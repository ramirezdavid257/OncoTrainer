export function parseOAuthError(search: string, hash: string): string | null {
  const searchParams = new URLSearchParams(search);
  let error = searchParams.get('error');
  let description = searchParams.get('error_description');

  if (!error && !description && hash) {
    const cleanHash = hash.startsWith('#') ? hash.slice(1) : hash;
    const hashParams = new URLSearchParams(cleanHash);
    error = hashParams.get('error');
    description = hashParams.get('error_description');
  }

  if (!error && !description) return null;

  if (description) {
    const decoded = decodeURIComponent(description.replace(/\+/g, ' '));
    if (/unable to exchange external code/i.test(decoded)) {
      return 'No fue posible canjear el código de autorización externo. Por favor, intenta iniciar sesión nuevamente.';
    }
    if (/access_denied/i.test(decoded)) {
      return 'Acceso denegado: el inicio de sesión fue cancelado o rechazado.';
    }
    return `Error de autenticación: ${decoded}`;
  }

  if (error) {
    if (error === 'access_denied') {
      return 'Acceso denegado: el inicio de sesión fue cancelado o rechazado.';
    }
    return `Error de autenticación: ${error}`;
  }

  return null;
}
