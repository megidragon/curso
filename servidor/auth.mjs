/* Autenticación: hash de contraseñas (scrypt), tokens de sesión y cookies. Sin dependencias externas. */
import crypto from 'node:crypto';

const SCRYPT = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const LONG_HASH = 64;

/** Devuelve {sal, hash} (hex) para una contraseña. */
export function hashClave(clave) {
  const sal = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(clave), sal, LONG_HASH, SCRYPT).toString('hex');
  return { sal, hash };
}

/** Comprueba una contraseña contra {sal, hash} en tiempo constante. */
export function verificarClave(clave, sal, hash) {
  try {
    const calc = crypto.scryptSync(String(clave), sal, LONG_HASH, SCRYPT);
    const esperado = Buffer.from(hash, 'hex');
    return esperado.length === calc.length && crypto.timingSafeEqual(calc, esperado);
  } catch {
    return false;
  }
}

export function nuevoToken() { return crypto.randomBytes(32).toString('base64url'); }

/** Hash del token para guardarlo en la base de datos (si se filtra la BD, los tokens no sirven). */
export function hashToken(token) { return crypto.createHash('sha256').update(String(token)).digest('hex'); }

export function leerCookies(cabecera) {
  const r = {};
  if (!cabecera) return r;
  for (const parte of cabecera.split(';')) {
    const i = parte.indexOf('=');
    if (i < 0) continue;
    const k = parte.slice(0, i).trim(), v = parte.slice(i + 1).trim();
    if (!k) continue;
    try { r[k] = decodeURIComponent(v); } catch { r[k] = v; }
  }
  return r;
}

export function cookie(nombre, valor, { maxAge, seguro } = {}) {
  let c = `${nombre}=${encodeURIComponent(valor)}; Path=/; HttpOnly; SameSite=Lax`;
  if (maxAge !== undefined) c += `; Max-Age=${Math.floor(maxAge)}`;
  if (seguro) c += '; Secure';
  return c;
}

/** Limitador sencillo en memoria: máx. `max` fallos por clave en `ventanaMs`. */
export function limitador(max, ventanaMs) {
  const mapa = new Map();
  return {
    bloqueado(clave) {
      const e = mapa.get(clave);
      if (!e) return false;
      if (Date.now() - e.inicio > ventanaMs) { mapa.delete(clave); return false; }
      return e.n >= max;
    },
    fallo(clave) {
      const e = mapa.get(clave);
      if (!e || Date.now() - e.inicio > ventanaMs) mapa.set(clave, { n: 1, inicio: Date.now() });
      else e.n++;
    },
    limpiar(clave) { mapa.delete(clave); }
  };
}
