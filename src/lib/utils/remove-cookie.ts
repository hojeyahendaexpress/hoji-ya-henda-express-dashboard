import Cookies from 'js-cookie';

export function removeCookie(key: string, path = '/') {
  Cookies.remove(key, { path });
}
