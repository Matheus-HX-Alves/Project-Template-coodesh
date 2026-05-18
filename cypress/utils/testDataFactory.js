function createSignupUser(profile = {}) {
  const timestamp = Date.now();
  const emailPrefix = profile.emailPrefix || `user.${timestamp}`;
  const username = profile.username || 'user';

  return {
    firstName: 'User',
    lastName: 'Automation',
    company: 'Coodesh',
    address: '123 Main St',
    address2: 'Suite 10',
    country: 'Canada',
    city: 'Toronto',
    state: 'Ontario',
    zipCode: '10000',
    mobilePhone: '11999999999',
    title: '1',
    password: `Password${timestamp}!`,
    dayBirth: '10',
    monthBirth: '5',
    yearBirth: '1995',
    ...profile,
    username: `${username}_${timestamp}`,
    email: `${emailPrefix}.${timestamp}@example.com`
  };
}

module.exports = {
  createSignupUser
};
