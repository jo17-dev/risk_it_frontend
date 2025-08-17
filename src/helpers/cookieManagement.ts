// perform cookie retreiving
export const  getCookie = (name:string)=> {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    const [cookieName, cookieValue] = cookie.trim().split('=');
    if (cookieName === name) {
      return decodeURIComponent(cookieValue);
    }
  }
  return undefined; 
}

export const setCookie = (
  name: string,
  value: string,
  options: {
    expires?: Date | number | string;
    path?: string;
    domain?: string;
    secure?: boolean;
    sameSite?: 'strict' | 'lax' | 'none';
  } = {}
) => {
  let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  if (options.expires) {
    if (typeof options.expires === 'number') {
      const date = new Date();
      date.setTime(date.getTime() + options.expires * 24 * 60 * 60 * 1000);
      cookie += `; expires=${date.toUTCString()}`;
    } else if (options.expires instanceof Date) {
      cookie += `; expires=${options.expires.toUTCString()}`;
    } else {
      cookie += `; expires=${options.expires}`;
    }
  }

  if (options.path) {
    cookie += `; path=${options.path}`;
  }

  if (options.domain) {
    cookie += `; domain=${options.domain}`;
  }

  if (options.secure) {
    cookie += '; secure';
  }

  if (options.sameSite) {
    cookie += `; samesite=${options.sameSite}`;
  }

  document.cookie = cookie;
};

export const updateCookie = (
  cookieName: string,
  fieldToUpdate: string,
  newValue: any,
  options?: {
    expires?: Date | number | string;
    path?: string;
    domain?: string;
    secure?: boolean;
    sameSite?: 'strict' | 'lax' | 'none';
  }
) => {
  // Récupérer le cookie existant
  const currentCookie = getCookie(cookieName);
  
  // Parser le cookie en objet (ou créer un nouvel objet si le cookie n'existe pas)
  let cookieData: Record<string, any> = {};
  if (currentCookie) {
    try {
      cookieData = JSON.parse(currentCookie);
    } catch (e) {
      console.error(`Le cookie ${cookieName} n'est pas un JSON valide`);
      return;
    }
  }

  // Mettre à jour le champ spécifié
  cookieData[fieldToUpdate] = newValue;

  // Convertir en string et mettre à jour le cookie
  setCookie(cookieName, JSON.stringify(cookieData), options);
};