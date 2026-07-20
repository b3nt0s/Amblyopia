import { useState, useEffect, useRef } from 'react';
import './FindPatternGame.css'
import Shape from '../components/pattern_parts/Shape';
import { Star } from '../components/pattern_parts/Star';
import { shuffle } from '../utils/shuffle';
import shapes from '../assets/shapes.json';


const correctSound = new Audio("/public/freesound_community-tada-fanfare-a-6313.mp3");
const wrongSound = new Audio("/public/lost.mp3");


const FindPatternGame = () => {
  const [targetShapeFound, setTargetShapeFound] = useState(false);
  const [verson, setVersion] = useState(0);
  const [v_patterns, setPatterns] = useState(shuffle([...shapes.shapes, ...shapes.shapes]))
  const [target, setTarget] = useState(Math.floor(Math.random() * shapes.shapes.length * 2))
  const [mistakesCount, setMistakesCount] = useState(0);

  const [looses, setLooses] = useState(0);
  const [wins, setWins] = useState(0);
  const [difficulty, setDifficulty] = useState(1);

  
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

//   const shapeSize = (windowWidth * 0.90) / 10; // your chosen size
//   const columns = Math.floor(windowWidth / shapeSize);
//   const rows = Math.floor(windowHeight * 0.85 / shapeSize);

//   const totalShapes = rows * columns;

  const correctSoundRef = useRef(correctSound);
  const wrongSoundRef = useRef(wrongSound);

  useEffect(() => {
    if (targetShapeFound) {
        let newPatterns;

        setMistakesCount(0);
        setWins(prev => prev + 1);
        setTimeout(() => {
            setVersion(prev => prev + 1);
            //Make the game harder
            if (wins > looses && difficulty > 0.7) {
                setDifficulty(prev=>prev - 0.3);
                if (v_patterns.length < shapes.shapes.length) {
                    newPatterns = shuffle(shapes.shapes).slice(0, v_patterns.length * 2)
                } else {
                    newPatterns = shuffle([...v_patterns, ...v_patterns]);
                }
            } else {
                newPatterns = shuffle(v_patterns);
            }
            setPatterns(newPatterns)
            setTarget(Math.floor(Math.random() * newPatterns.length));
        }, 3500);
        console.log("You found it!");
        correctSoundRef.current.currentTime = 0;
        correctSoundRef.current.play();
    }
  }, [targetShapeFound]);

  useEffect(() => {
    if(mistakesCount >= 5) { 
        let newPatterns;

        setVersion(prev => prev + 1);
        setMistakesCount(0);
        setLooses(prev => prev + 1);
        wrongSoundRef.current.currentTime = 0;
        wrongSoundRef.current.play();
        //TODO: make the game easyer
        if (wins < looses && difficulty <= 3 && v_patterns.length > 3){
            setDifficulty(prev=>prev + 0.3)
            newPatterns = shuffle(shapes.shapes).slice(0, v_patterns.length / 2);
        } else {
            newPatterns = shuffle(shapes.shapes).slice(0, v_patterns.length);
        }
        setPatterns(newPatterns);
        setTarget(Math.floor(Math.random() * newPatterns.length));
    }
  }, [mistakesCount])


  useEffect(() => {
    // correctSoundRef.current = new Audio("/public/freesound_community-086060_tadawav-85939.mp3");
    // correctSoundRef.current = new Audio("/public/freesound_community-tada-fanfare-a-6313.mp3");
  }, []);

  useEffect(() => {
    wrongSoundRef.current = new Audio("/public/lost.mp3");
  }, []);



  const compareShape = (shape1, shape2) => {
    return (shape1.color == shape2.color &&
                shape1.shape == shape2.shape &&
        shape1.innerShape == shape2.innerShape)
  }

  const reverseColor = (color) => {
    return color == "red" ? "blue" : "red";
  }

  return (
    <div 
        className='game-board'
        key={verson}
        style={{
            display: "grid",
            gridTemplateColumns: `repeat(auto-fill, minmax(${(windowWidth * 0.90) / 10 * difficulty}px, 2fr))`
        }}
    >
        <div className='task-holder'>
        <p >{`Find: ${reverseColor(v_patterns[target].color)} ${v_patterns[target].innerShape} inside ${v_patterns[target].color} ${v_patterns[target].shape}`}

        </p>
        </div>
            <p className='score'>{`Won: ${wins}`}</p>
            <p className='score'>{`Lost: ${looses}`}</p>
        {
            // shuffle(Array.from({ length: patterns.length })).map((j, i) => (
            v_patterns.map((pat, i) => (
                <Shape
                    key={`shape#${i}`}
                    setTargetShapeFound={setTargetShapeFound} 
                    targetShapeFound={targetShapeFound}
                    
                    target={compareShape(v_patterns[target], pat)}
                    // shape={i % 2 == 0 ? "circle" : "square"}
                    // color={i % 2 == 0 ? "red" : "blue"}
                    // innerShape={i % 2 == 0 ? "circle" : "square"}
                    shape={pat.shape}
                    color={pat.color}
                    innerShape={pat.innerShape}

                    index={i}
                    setMistakesCount={setMistakesCount}
                />
            ))
        }
            
        
        <Star display={targetShapeFound} />
    </div>
  );
};

export default FindPatternGame;
