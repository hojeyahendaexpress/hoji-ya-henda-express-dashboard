import Cookies from 'js-cookie';

import { SetCookieData } from '@/types/set-cookie-data';

export function setCookie({ key, value, path = '/' }: SetCookieData) {
  Cookies.set(key, value, { path });
}
