import React from 'react'
import Dog from '../Dog';
import Cow from './Cow';

function Main() {
  const style2 = {
    width: '100%',
    height: '200px',
    backgroundColor: 'skyblue',
    color: '#fff'
  }
  return (
    <div style={style2}>
      메인
      <Dog></Dog>
      <Cow></Cow>
    </div>
  )
}

export default Main

