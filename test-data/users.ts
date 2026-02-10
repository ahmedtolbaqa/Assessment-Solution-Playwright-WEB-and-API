export const createUser = () => {
  const timestamp = Date.now();

  return {
    username: `User${timestamp}`,
    email: `user_${timestamp}@mail.com`,
    password: 'Password123',
  };
};
