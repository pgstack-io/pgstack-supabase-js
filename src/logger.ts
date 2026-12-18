export const logger = {
  log: (...args: any[]) => {
    console.log('>>>[PgStack]', ...args);
  },
}
