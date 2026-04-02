
import { mainAPI } from './api'

export const inventoryService = {
  adjustStock: (id,data) => {
    return mainAPI({
      method: 'PUT',
      url: `/api/ingredients/${id}/adjust`,
      data
    })
  },
  addIngredient: (data) => {
    return mainAPI({
      method: 'POST',
      url: `/api/ingredients/`,
      data
    })
  },
  getIngredients: () => {
    return mainAPI({
      method: 'GET',
      url: `/api/ingredients`
    })
  },
 
}
