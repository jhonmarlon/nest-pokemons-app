export const EnvConfiguration = () => ({
  environment: process.env.NODE_ENV || 'dev',
  mongoDb: process.env.MONGO_DB,
  PORT: process.env.PORT || 3002,
  defaultLimit: Number(process.env.DEFAULT_LIMIT),
});
