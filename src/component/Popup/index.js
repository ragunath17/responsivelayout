import { useState } from 'react'
import './index.css'

const Popup = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false)

    const handleOpen = () => setIsPopupOpen(true)
    const handleClose = () => setIsPopupOpen(false)

    return (
        <div>
            <div className='what-is-umf-card'>
                <img src='https://res.cloudinary.com/ducenz904/image/upload/v1756645583/Vector_vhitgi.svg'
                    alt='info' className='info' onClick={handleOpen} />
                <p className='what-is-umf'>What is UMF and MGO?</p>
            </div>

            {isPopupOpen && (
                <div>
                    <div>
                        <img src="https://res.cloudinary.com/ducenz904/image/upload/v1756651149/Vector_1_dhohfe.svg"
                            alt="vector" className='triangle' />
                    </div>
                    <div className="popup-card">
                        <div>
                            <div className="sub-card">
                                <p className='sub-card-para'><span>UMF</span> is the strength and purity rating of Manuka honey.</p>
                                <div className='rating-container'>
                                    <p className='rating1'>10+</p>
                                    <p className='rating2'>15+</p>
                                    <p className='rating3'>20+</p>
                                    <p className='rating4'>24+</p>
                                    <p className='rating5'>26+</p>
                                    <p className='rating6'>28+</p>
                                    <p className='rating7'>30+</p>
                                </div>
                                <p className='sub-card-para2'>The higher the number, the greater the potency and rarity of Manuka honey.</p>
                            </div>
                            <div className="sub-card">
                                <p className='sub-card-para'><span>MGO</span> is the key natural compound that gives Manuka honey its special antibacterial strength.</p>
                                <div className='rating-container'>
                                    <p className='rating1'>263+</p>
                                    <p className='rating2'>514+</p>
                                    <p className='rating3'>829+</p>
                                    <p className='rating4'>1122+</p>
                                    <p className='rating5'>1282+</p>
                                    <p className='rating6'>1450+</p>
                                    <p className='rating7'>1620+</p>
                                </div>
                                <p className='sub-card-para2'>The higher the number, the higher the antibacterial properties in the honey.</p>
                            </div>
                        </div>
                        <button type='button' onClick={handleClose} className="close-btn">Close</button>
                    </div>
                </div>
            )}

        </div>
    )
}

export default Popup
