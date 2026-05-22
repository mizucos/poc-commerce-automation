export async function isLoggedIn(page, config) {
  const url = page.url();
  if (config.loginUrl && normalize(url).startsWith(normalize(config.loginUrl))) {
    return false;
  }

  return true;
}

export async function assertLoggedIn(page, config) {
  if (!(await isLoggedIn(page, config))) {
    throw new Error("Shopling session is not valid. Run npm run shopling:login again.");
  }
}

function normalize(value) {
  return value.replace(/\/+$/, "");
}
