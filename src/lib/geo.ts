/**
 * IP地理位置检测工具
 * 根据访问者的IP地址自动检测其所在国家/地区
 * 支持CDN头部和IP API查询，带缓存以提高性能
 */

// 国家代码到语言代码的映射
export const COUNTRY_TO_LOCALE: Record<string, string> = {
  // 英语国家
  US: "en", // 美国
  GB: "en", // 英国
  CA: "en", // 加拿大
  AU: "en", // 澳大利亚
  NZ: "en", // 新西兰
  IE: "en", // 爱尔兰
  SG: "en", // 新加坡
  HK: "en", // 香港
  
  // 中文国家/地区
  CN: "zh", // 中国大陆
  TW: "zh", // 台湾
  MO: "zh", // 澳门
  
  // 其他常见语言
  JP: "ja", // 日语
  KR: "ko", // 韩语
  DE: "de", // 德语
  FR: "fr", // 法语
  ES: "es", // 西班牙语
  PT: "pt", // 葡萄牙语
  IT: "it", // 意大利语
  RU: "ru", // 俄语
  AR: "ar", // 阿拉伯语
  TH: "th", // 泰语
  VI: "vi", // 越南语
  ID: "id", // 印尼语
  MS: "ms", // 马来语
  HI: "hi", // 印地语
  NL: "nl", // 荷兰语
  PL: "pl", // 波兰语
  TR: "tr", // 土耳其语
  UK: "uk", // 乌克兰语
  SV: "sv", // 瑞典语
  DA: "da", // 丹麦语
  FI: "fi", // 芬兰语
  NO: "no", // 挪威语
  CS: "cs", // 捷克语
  RO: "ro", // 罗马尼亚语
  HU: "hu", // 匈牙利语
  EL: "el", // 希腊语
  HE: "he", // 希伯来语
};

// 简单的内存缓存
const localeCache = new Map<string, { locale: string | null; timestamp: number }>();
const CACHE_TTL = 60 * 60 * 1000; // 缓存1小时

/**
 * 从请求头中获取国家代码
 * 支持多种CDN和代理服务
 */
export function getCountryFromHeaders(headers: Headers): string | null {
  // Cloudflare
  const cfCountry = headers.get("cf-ipcountry");
  if (cfCountry) return cfCountry;

  // Vercel
  const vercelCountry = headers.get("x-vercel-ip-country");
  if (vercelCountry) return vercelCountry;

  // Akamai
  const akamaiCountry = headers.get("x-akamai-request-client-geolocation");
  if (akamaiCountry) return akamaiCountry;

  // AWS CloudFront
  const cloudfrontCountry = headers.get("cloudfront-viewer-country");
  if (cloudfrontCountry) return cloudfrontCountry;

  // Nginx (需要配置 geoip 模块)
  const nginxCountry = headers.get("x-geo-country");
  if (nginxCountry) return nginxCountry;

  return null;
}

/**
 * 从IP地址获取国家代码
 * 使用免费的 IP API 服务，带缓存
 */
export async function getCountryFromIP(ip: string): Promise<string | null> {
  // 跳过本地和私有IP
  if (
    ip === "localhost" ||
    ip.startsWith("127.") ||
    ip.startsWith("10.") ||
    ip.startsWith("192.168.") ||
    ip.startsWith("172.16.") ||
    ip.startsWith("::1") ||
    ip.startsWith("fe80:") ||
    ip.startsWith("fc00:") ||
    ip.startsWith("fd00:")
  ) {
    return null;
  }

  // 检查缓存
  const cached = localeCache.get(ip);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.locale;
  }

  try {
    // 使用 ip-api.com (免费版有限制，生产环境建议使用付费版或本地数据库)
    const response = await fetch(`http://ip-api.com/json/${ip}?fields=countryCode`, {
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const countryCode = data.countryCode || null;
    
    // 存入缓存
    if (countryCode) {
      localeCache.set(ip, { locale: countryCode, timestamp: Date.now() });
    }
    
    return countryCode;
  } catch (error) {
    console.error("Failed to get country from IP:", error);
    return null;
  }
}

/**
 * 根据国家代码获取对应的语言代码
 */
export function getLocaleFromCountry(countryCode: string | null): string | null {
  if (!countryCode) return null;
  return COUNTRY_TO_LOCALE[countryCode.toUpperCase()] || null;
}

/**
 * 获取客户端IP地址
 */
export function getClientIP(headers: Headers): string | null {
  // 检查各种代理头部
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  const realIP = headers.get("x-real-ip");
  if (realIP) return realIP;

  const clientIP = headers.get("client-ip");
  if (clientIP) return clientIP;

  return null;
}

/**
 * 检测访问者应该使用的语言
 * 优先顺序：
 * 1. 从CDN/代理头部获取国家代码（最快）
 * 2. 从IP地址查询国家代码
 * 3. 返回null表示使用默认语言
 * 
 * 支持的语言: en (英语), zh (中文)
 */
export async function detectLocaleFromRequest(headers: Headers): Promise<string | null> {
  // 1. 尝试从请求头获取国家代码（CDN/代理提供）
  let countryCode = getCountryFromHeaders(headers);
  
  if (countryCode) {
    return getLocaleFromCountry(countryCode);
  }

  // 2. 尝试从IP地址查询
  const clientIP = getClientIP(headers);
  
  if (clientIP) {
    countryCode = await getCountryFromIP(clientIP);
    
    if (countryCode) {
      return getLocaleFromCountry(countryCode);
    }
  }

  // 3. 无法检测，返回null使用默认语言
  return null;
}
