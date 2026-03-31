import 'url:https://www.googletagmanager.com/gtag/js?id=G-XXXXXX';

declare global {
  var dataLayer: any[];
  function gtag(...args: any[]): void;
}

window.dataLayer = window.dataLayer || [];
window.gtag = function () {
  dataLayer.push(arguments);
};
gtag('js', new Date());
gtag('config', 'G-XXXXXX');
