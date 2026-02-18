import React, { useContext } from 'react'
import AuthContext from './src/feature/auth/context/AuthContext'
import { useAddToCartMutation } from './src/feature/cart/model/cartQueries'

function prob() {
    const { user } = useContext(AuthContext)

    const deleteMutation = useAddToCartMutation
  return (
    <div>prob</div>
  )
}

export default prob