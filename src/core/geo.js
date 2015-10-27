// Tiny country lookup from a referrer host (demo data, not exhaustive).
var MAP = {
    'google.com': 'US', 'google.co.uk': 'GB', 'yandex.ru': 'RU',
    'baidu.com': 'CN', 'twitter.com': 'US', 'naver.com': 'KR'
};

function countryFor(host) {
    return MAP[host] || 'XX';
}

module.exports = { countryFor: countryFor };
