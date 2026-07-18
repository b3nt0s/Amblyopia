import { useState } from 'react';
import './FindPatternGame.css'
import Shape from '../components/pattern_parts/Shape';
import { Star } from '../components/pattern_parts/Star';

const pattres = [
    {
        color: "blue",
        shape : "square",
        innerShape: "square"
    },
    {
        color: "red",
        shape : "square",
        innerShape: "square"
    },
    {
        color: "blue",
        shape : "circle",
        innerShape: "square"
    },
    {
        color: "red",
        shape : "circle",
        innerShape: "square"
    },
    {
        color: "blue",
        shape : "circle",
        innerShape: "circle"
    }
];

const FindPatternGame = () => {
  const [targetShapeFound, setTargetShapeFound] = useState(false);
  const [verson, setVersion] = useState(0);
  
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

  const shapeSize = (windowWidth * 0.90) / 10; // your chosen size
  const columns = Math.floor(windowWidth / shapeSize);
  const rows = Math.floor(windowHeight * 0.85 / shapeSize);

  const totalShapes = rows * columns;


//   console.log("widow width: ", windowWidth);
//   console.log("shape size: ", shapeSize);
//   console.log(rows)

  return (
    <div 
        className='game-board'
        key={verson}
        style={{
            display: "grid",
            gridTemplateColumns: `repeat(auto-fill, minmax(${shapeSize}px, 1fr))`
        }}
    >
        <p>{`Find: tmp: click on the 6th`}</p>
        {
            Array.from({ length: totalShapes }).map((_, i) => (
                <Shape
                    key={`shape#${i}`}
                    setTargetShapeFound={setTargetShapeFound} 
                    targetShapeFound={targetShapeFound}
                    target={i == 5 ? true : false}
                    shape={i % 2 == 0 ? "circle" : "square"}
                    color={i % 2 == 0 ? "red" : "blue"}
                    innerShape={i % 2 == 0 ? "circle" : "square"}
                    index={i}
                />
            ))
        }
            
        
        <Star display={targetShapeFound} />
    </div>
  );
};

export default FindPatternGame;
