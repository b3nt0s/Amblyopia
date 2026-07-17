import '../assets/Bear.css'


/**
 * @param {size} Number 
 */
const Bear = ({size}) => {
    const bearStyle = size ? { '--bear-size': `${size}vw` } : {};

    return (
        <>
        <div className="bear" style={bearStyle}>
            <div className="head-skin">
                <div className="head">
                    <div className="face">
                        <div className="eye left-eye">
                            <div className="pupil">
                                <div className="eye-blink"></div>
                            </div>
                            <div className="eye-brow eye-brow-left"></div>
                        </div>
                        <div className="eye right-eye">
                            <div className="pupil">
                                <div className="eye-blink"></div>
                            </div>
                            <div className="eye-brow eye-brow-right"></div>
                        </div>
                        <div className="face-curve"></div>
                        <div className='glasses'>
                            <div className='left_glass'></div>
                            <div className='right_glass'></div>
                            <div className='left_earing'></div>
                            <div className='right_earing'></div>
                            <div className='glass_nose_holder'></div>
                        </div>
                        
                    </div>
                    <div className="nose">
                        <div className="nose-blink"></div>
                    </div>
                    <div className="mouth"></div>
                    <div className="ear left-ear">
                        <div className="in-ear"></div>
                    </div>
                    <div className="ear right-ear">
                        <div className="in-ear"></div>
                    </div>
                </div>
            </div>
            <div className="body-skin">
                <div className="body-curve left-body-curve"></div>
                <div className="body-curve right-body-curve"></div>
                <div className="body">
                    <div className="hand left-hand">
                        <div className="nail n1"></div>
                        <div className="nail n2"></div>
                        <div className="nail n3"></div>
                    </div>
                    <div className="hand right-hand">
                        <div className="nail n1"></div>
                        <div className="nail n2"></div>
                        <div className="nail n3"></div>
                    </div>
                    <div className="feet left-feet">
                        <div className="nail n1"></div>
                        <div className="nail n2"></div>
                        <div className="nail n3"></div>
                    </div>
                    <div className="feet right-feet">
                        <div className="nail n1"></div>
                        <div className="nail n2"></div>
                        <div className="nail n3"></div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default Bear;