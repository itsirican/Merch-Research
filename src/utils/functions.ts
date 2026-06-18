export function replaceKeywords(keywords: string) {
  const encoded = encodeURIComponent(keywords)
    .replace(/[!'()*]/g, function (c) {
      return "%" + c.charCodeAt(0).toString(16).toUpperCase();
    })
    .replaceAll("%20", "+");
  return `https://www.amazon.com/Novelty-More-Last-30-days/s?keywords=${encoded}
&rh=n%3A7147445011%2Cp_n_date_first_available_absolute%3A15196852011%2Cp_6%3AATVPDKIKX0DER&dc=
&qid=1780960376&refresh=1&rnid=2661611011&ref=sr_nr_p_36_0_0&low-price=13&high-price=24`;
}
