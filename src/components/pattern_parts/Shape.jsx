import React, { useState, useRef } from 'react';
import './Shape.css'


export const Shape = ({targetShapeFound,
	setTargetShapeFound, target, shape, color, innerShape, index, setMistakesCount}) => {
  const [rightClicked, setRightClicked] = useState(false);
  const [wrongClicked, setWrongClicked] = useState(false);


	const handleClick = () => {
        if (target) {
            if (targetShapeFound) return;
            setTargetShapeFound(true);
            setRightClicked(true);
            setTimeout(() => {
                setTargetShapeFound(false);
            }, 5000);
        } else {
            
            setMistakesCount(prev => prev + 1);
            setWrongClicked(true);
            setTimeout(() => {
                setWrongClicked(false);
            }, 500);
        }
	};


  return ( // TODO: add glasses required sign
    <div
        className={`shape`} 
        style={{
                animationDelay: `${index * 0.04}s`
        }}
    >
        <div 
            className={`${wrongClicked && "shake"} ${rightClicked && "tada"}`}
        >
            <div 
                className={
                    `${shape}-shape outer-shape 
                    `
                } 
                style={{
                    background: `${color == "red" ? "#ff0000" : "#00ffff"}`,
                }}
                onClick={handleClick}
            >
                <div 
                    className={`${innerShape}-shape inner-shape`}
                    style={{background: `${color == "red" ? "#00ffff" : "#ff0000"}`}}
                >
                </div>
            </div>
        </div>
    </div>
  );
};


export default Shape;

// import './Shape.css';


// const Shape = () => {
//     return 
//     // <div className={`shape-${shape}`} style={{ backgroundColor: `${filling}` }}>
//     //     Hello Shape
//     // </div>
//     <div className="circle">
//         Hello Shape
//     </div>
// }

// export default Shape