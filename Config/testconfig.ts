export const testConfig = {
baseUrl: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',

credentials: {
    username: process.env.ORANGE_HRM_USERNAME ?? '',
    password: process.env.ORANGE_HRM_PASSWORD ?? ''
  },

  timeout: 30000

};


