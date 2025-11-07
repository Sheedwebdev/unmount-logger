import React, { useState }  from 'react';
import UnmountLogger from '../UnmountLogger';
import styled from 'styled-components';

  function App() {
    const [shown, setShown] = useState(true);
    return (
      <Wrapper>
        <Button onClick={() => setShown(!shown)}>{shown ? "Hide" : "Show"}</Button>
        {shown && <UnmountLogger />}
      </Wrapper>
    )
  } 

  const Button = styled.button`
    background-color: hsl(135deg 100% 50%);
    font-size: 1.25rem;
    font-weight: 700;
    
    &:hover {
      background-color: hsl(135deg 100% 40%);
    }
  `;

  const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100vw;
    min-height: 100vh;
  `;

export default App;