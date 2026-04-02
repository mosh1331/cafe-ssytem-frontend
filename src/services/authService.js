import { authAPI } from './api'

export const authService = {
  loginUser: data => {
    return authAPI({
      method: 'POST',
      url: `/login`,
      data
    })
  },
  registerStaff: (data) => {
    return authAPI({
      method: 'POST',
      url: `/register`,
      data
    })
  },
  getProfile: () => {
    return authAPI({
      method: 'GET',
      url: `/me`
    })
  },
  getUsers: () => {
    return authAPI({
      method: 'GET',
      url: `/users`
    })
  }
}
