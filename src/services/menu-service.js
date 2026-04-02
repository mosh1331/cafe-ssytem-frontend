import { mainAPI } from './api'

export const menuService = {
  createMenuItem: data => {
    return mainAPI({
      method: 'POST',
      url: `/api/menu`,
      data
    })
  },
  updateOrderAPi: (id, data) => {
    return mainAPI({
      method: 'PATCH',
      url: `/api/${id}/status`,
      data
    })
  },
  getMenuItems: () => {
    return mainAPI({
      method: 'GET',
      url: `/api/menu`
    })
  },
  getMenuCategories: () => {
    return mainAPI({
      method: 'GET',
      url: `/api/categories`
    })
  },
  getMenuIngredients: () => {
    return mainAPI({
      method: 'GET',
      url: `/api/ingredients`
    })
  },
  addCategory: data => {
    return mainAPI({
      method: 'POST',
      url: `/api/categories/`,
      data
    })
  },
}
