import React, { useEffect }  from 'react';


  function UnmountLogger() {
    useEffect(() => {
      console.log('Compoent has mounted ✅');

      return () => {
        console.log('Component has unmounted ❌');
      }

    }, []);

    return (
      <h1>I'm on the screen!</h1>
    );
  }

export default UnmountLogger;