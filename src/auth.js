export function checkAutorizacion() {
  if (typeof document !== 'undefined') {
    const authCookie = document.cookie
      .split('; ')
      .find(row => row.startsWith('minkaytec_auth='))
      ?.split('=')[1];
      
    return authCookie && authCookie.trim() !== '' ? true : false;
    // verifica que authCookie no sea null, undefined o una cadena vacía
  }
}