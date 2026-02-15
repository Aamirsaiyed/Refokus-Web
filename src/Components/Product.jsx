import React from 'react'
import Button from './button'

const Product = ({ product }) => {
    return (
        <div className='w-full py-20 text-white'>
            <div className='max-w-screen-xl mx-auto flex items-center justify-between'>
                <h2 className='text-6xl capitalize font-medium '>{product.title}</h2>
                <div className='dets w-1/3 space-y-6'>
                    <p>{product.description}</p>
                    <div className='flex space-x-4'>
                        {product.live && <Button text="Live Demo" />}
                        {product.case && <Button text="Case Study" />}
                    </div>

                </div>

            </div>

        </div>
    )
}

export default Product