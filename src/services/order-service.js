import { mainAPI } from './api'

export const orderService = {
  placeOrderAPi: data => {
    return mainAPI({
      method: 'POST',
      url: `/api/orders/`,
      data
    })
  },
   updateOrderAPi: (id,data) => {
    return mainAPI({
      method: 'PUT',
      url: `/api/orders/${id}/status/`,
      data
    })
  },
  getOrders: ({status=null}) => {
    return mainAPI({
      method: 'GET',
      url: `/api/orders${status ? `?status=${status}`:``}`
    })
  }
}
