import OrganismList from './components/viewTypes/listview'
import Treeviewer from './components/viewTypes/newtree'
import { useState} from 'react'
import styles from '../styles/Home.module.css';


export default function Home() {

  const [view, setView] = useState('list');



  const treeClick = () => {
    setView('tree');
  };
  const listClick = () => {
    setView('list');
  }

//below is the title for the button
  //const title = isTreeView ? 'Switch to list view' : 'Switch to tree view';

  return (
    <>
      <main >
    
        <div>
        <h1 className={styles.title}>
        Uploaded Genomes 
          </h1>
          {/* <button title={title} className='Button' onClick={handleClick}>{isTreeView ? 'List' : 'Tree'}</button> */}
           <button className={`Button ${view === 'list' ? 'Highlighted' : ''}`} onClick={listClick}>List </button>
           <button className={`Button ${view === 'tree' ? 'Highlighted' : ''}`} onClick={treeClick}>Tree</button>
         
      <p>    </p>
      <div>
      {(view == 'list') ?  <OrganismList  /> : <Treeviewer /> }</div>
       
       </div>
     
        <div className='rightcolumn'>
        <table>
          <thead>
            <tr>
              <th>Strain</th>
              <th>Number of Scaffolds</th>
              <th>Size</th>
            </tr>
          </thead>
          <tbody><tr><td><i> </i> strain </td><td>43</td><td>45M</td></tr>
<tr><td><i> </i> strain </td><td>14</td><td>43M</td></tr>
<tr><td><i> </i> strain </td><td>32</td><td>45M</td></tr>
<tr><td><i> </i> strain </td><td>37</td><td>54M</td></tr>
<tr><td><i> </i> strain </td><td>50</td><td>48M</td></tr>
<tr><td><i> </i> strain </td><td>19</td><td>47M</td></tr>
<tr><td><i> </i> strain </td><td>9</td><td>39M</td></tr>
<tr><td><i> </i> strain </td><td>15</td><td>42M</td></tr>
</tbody>
        </table>
        </div>

      </main>
    </>
  )
}
