import React from 'react'

const Marque = ({ imagesUrl }) => {
    return (
        <div className='flex w-full py-8 items-center justify-center  gap-20  whitespace-nowrap '>
            {imagesUrl.map((url, index) => (
                <img key={index} src={url} alt={`Marque ${index}`} className='w-32 object-contain' />
            ))}
            {
                imagesUrl.map((url, index) => (
                    <img key={index} src={url} alt={`Marque ${index}`} className='w-32 object-contain' />
                ))
            }
        </div>
    )
}

export default Marque