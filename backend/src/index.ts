import { app, PORT } from './infrastructure/server';

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
