import React, { useState } from 'react';

function InteractableButton() {
  const [clicked, setClicked] = useState(false);

  return (
    <button onClick={() => setClicked(!clicked)}>
      {clicked ? 'Clicked!' : 'Click Me'}
    </button>
  );
}