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
        Oomycetes Genomes 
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
          <tbody><tr><td><i>Albugo candida</i> strain 2VRR</td><td>251</td><td>34M</td></tr>
<tr><td><i>Albugo candida</i> strain Ac2v</td><td>363</td><td>36M</td></tr>
<tr><td><i>Albugo candida</i> strain Ac</td><td>5216</td><td>34M</td></tr>
<tr><td><i>Albugo candida</i> strain Em2</td><td>5784</td><td>33M</td></tr>
<tr><td><i>Albugo laibachii</i> strain Nc14</td><td>3827</td><td>33M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain 197901</td><td>24524</td><td>72M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain APO3</td><td>835</td><td>74M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain D2</td><td>12226</td><td>53M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain Da</td><td>8084</td><td>51M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain FDL457</td><td>27993</td><td>71M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain Kv</td><td>12027</td><td>54M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain Pc</td><td>6221</td><td>51M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain SA</td><td>12809</td><td>53M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain Si</td><td>12518</td><td>53M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain Sv</td><td>8676</td><td>51M</td></tr>
<tr><td><i>Aphanomyces astaci</i> strain Yx</td><td>13420</td><td>54M</td></tr>
<tr><td><i>Aphanomyces cochlioides</i> strain 103-1</td><td>94</td><td>74M</td></tr>
<tr><td><i>Aphanomyces euteiches</i> strain ATCC</td><td>604</td><td>56M</td></tr>
<tr><td><i>Aphanomyces euteiches</i> strain EG109</td><td>6473</td><td>58M</td></tr>
<tr><td><i>Aphanomyces euteiches</i> strain MF1</td><td>7789</td><td>59M</td></tr>
<tr><td><i>Aphanomyces euteiches</i> strain NC1</td><td>15477</td><td>52M</td></tr>
<tr><td><i>Aphanomyces euteiches</i> strain pea</td><td>604</td><td>56M</td></tr>
<tr><td><i>Aphanomyces euteiches</i> strain RB84</td><td>7082</td><td>59M</td></tr>
<tr><td><i>Aphanomyces invadans</i> strain NJM0002</td><td>12298</td><td>52M</td></tr>
<tr><td><i>Aphanomyces invadans</i> strain NJM9701</td><td>481</td><td>70M</td></tr>
<tr><td><i>Aphanomyces stellatus</i> strain CBS</td><td>7581</td><td>61M</td></tr>
<tr><td><i>Bremia lactucae</i> strain SF5</td><td>211</td><td>113M</td></tr>
<tr><td><i>Elongisporangium anandrum</i> strain CBS</td><td>2732</td><td>38M</td></tr>
<tr><td><i>Elongisporangium dimorphum</i> strain CBS</td><td>3869</td><td>39M</td></tr>
<tr><td><i>Elongisporangium prolatum</i> strain CBS</td><td>3655</td><td>44M</td></tr>
<tr><td><i>Elongisporangium senticosum</i> strain CBS</td><td>9395</td><td>44M</td></tr>
<tr><td><i>Elongisporangium undulatum</i> strain CBS</td><td>4287</td><td>40M</td></tr>
<tr><td><i>Globisporangium abappressorium</i> strain CBS</td><td>6460</td><td>48M</td></tr>
<tr><td><i>Globisporangium alternatum</i> strain CBS</td><td>4451</td><td>41M</td></tr>
<tr><td><i>Globisporangium barbulae</i> strain CBS</td><td>5486</td><td>42M</td></tr>
<tr><td><i>Globisporangium camurandrum</i> strain CBS</td><td>7868</td><td>56M</td></tr>
<tr><td><i>Globisporangium canariense</i> strain CBS</td><td>4692</td><td>40M</td></tr>
<tr><td><i>Globisporangium carolinianum</i> strain CBS</td><td>4346</td><td>34M</td></tr>
<tr><td><i>Globisporangium cederbergense</i> strain CBS</td><td>4342</td><td>39M</td></tr>
<tr><td><i>Globisporangium cryptoirregulare</i> strain 13-22</td><td>11857</td><td>38M</td></tr>
<tr><td><i>Globisporangium cryptoirregulare</i> strain 81774-98</td><td>6910</td><td>42M</td></tr>
<tr><td><i>Globisporangium cryptoirregulare</i> strain 99-1880</td><td>11110</td><td>39M</td></tr>
<tr><td><i>Globisporangium cryptoirregulare</i> strain 99-2070</td><td>9926</td><td>41M</td></tr>
<tr><td><i>Globisporangium cryptoirregulare</i> strain C205</td><td>7206</td><td>42M</td></tr>
<tr><td><i>Globisporangium cryptoirregulare</i> strain C206</td><td>7499</td><td>42M</td></tr>
<tr><td><i>Globisporangium cryptoirregulare</i> strain C223</td><td>12224</td><td>39M</td></tr>
<tr><td><i>Globisporangium cryptoirregulare</i> strain C228</td><td>12781</td><td>37M</td></tr>
<tr><td><i>Globisporangium cryptoirregulare</i> strain CBS</td><td>13768</td><td>49M</td></tr>
<tr><td><i>Globisporangium cylindrosporum</i> strain CBS</td><td>12210</td><td>47M</td></tr>
<tr><td><i>Globisporangium cylindrosporum</i> strain DAOMC</td><td>3767</td><td>44M</td></tr>
<tr><td><i>Globisporangium cylindrosporum</i> strain IMI</td><td>11841</td><td>38M</td></tr>
<tr><td><i>Globisporangium cystogenes</i> strain CBS</td><td>4543</td><td>35M</td></tr>
<tr><td><i>Globisporangium debaryanum</i> strain CBS</td><td>5368</td><td>45M</td></tr>
<tr><td><i>Globisporangium echinulatum</i> strain CBS</td><td>5136</td><td>41M</td></tr>
<tr><td><i>Globisporangium emineosum</i> strain CBS</td><td>7407</td><td>50M</td></tr>
<tr><td><i>Globisporangium erinaceum</i> strain CBS</td><td>5114</td><td>41M</td></tr>
<tr><td><i>Globisporangium heterothallicum</i> strain CBS</td><td>5276</td><td>35M</td></tr>
<tr><td><i>Globisporangium huanghuaiense</i> strain Chen521</td><td>198</td><td>59M</td></tr>
<tr><td><i>Globisporangium irregulare</i> strain 73028-97</td><td>4548</td><td>44M</td></tr>
<tr><td><i>Globisporangium irregulare</i> strain C20</td><td>4082</td><td>43M</td></tr>
<tr><td><i>Globisporangium irregulare</i> strain C216</td><td>12116</td><td>39M</td></tr>
<tr><td><i>Globisporangium irregulare</i> strain C246</td><td>5346</td><td>42M</td></tr>
<tr><td><i>Globisporangium irregulare</i> strain CBS</td><td>9658</td><td>46M</td></tr>
<tr><td><i>Pythium irregulare</i> strain DAOM</td><td>5887</td><td>43M</td></tr>
<tr><td><i>Globisporangium irregulare</i> strain DAOMC</td><td>5350</td><td>44M</td></tr>
<tr><td><i>Globisporangium irregulare</i> strain IMI</td><td>12606</td><td>38M</td></tr>
<tr><td><i>Globisporangium irregulare</i> strain NBRC</td><td>4075</td><td>42M</td></tr>
<tr><td><i>Globisporangium iwayamae</i> strain CBS</td><td>4850</td><td>40M</td></tr>
<tr><td><i>Pythium iwayamai</i> strain DAOM</td><td>11541</td><td>44M</td></tr>
<tr><td><i>Globisporangium lucens</i> strain CBS</td><td>5586</td><td>45M</td></tr>
<tr><td><i>Globisporangium mamillatum</i> strain CBS</td><td>5705</td><td>45M</td></tr>
<tr><td><i>Globisporangium megalacanthum</i> strain CBS</td><td>7295</td><td>52M</td></tr>
<tr><td><i>Globisporangium middletonii</i> strain CBS</td><td>6591</td><td>42M</td></tr>
<tr><td><i>Peronospora effusa</i> strain UA202013</td><td>17</td><td>57M</td></tr>
<tr><td><i>Peronosclerospora sorghi</i> strain P6</td><td>6583</td><td>316M</td></tr>
<tr><td><i>Phytophthora agathidicida</i> strain 3770</td><td>11</td><td>56M</td></tr>
<tr><td><i>Phytophthora capsici</i> strain LT263</td><td>34</td><td>77M</td></tr>
<tr><td><i>Phytophthora capsici</i> strain WB2</td><td>17</td><td>74M</td></tr>
<tr><td><i>Phytophthora infestans</i> strain 1306</td><td>600</td><td>240M</td></tr>
<tr><td><i>Phytophthora plurivora</i> strain TJ71</td><td>18</td><td>46M</td></tr>
<tr><td><i>Phytophthora sojae</i> strain 2457</td><td>24</td><td>82M</td></tr>
<tr><td><i>Phytophthora sojae</i> strain 2858</td><td>18</td><td>82M</td></tr>
<tr><td><i>Phytophthora sojae</i> strain 3444</td><td>21</td><td>82M</td></tr>
<tr><td><i>Phytophthora sojae</i> strain JS2</td><td>12</td><td>83M</td></tr>
<tr><td><i>Phytophthora sojae</i> strain KACC-40412</td><td>17</td><td>83M</td></tr>
<tr><td><i>Phytophthora sojae</i> strain KACC-40468</td><td>21</td><td>82M</td></tr>
<tr><td><i>Phytophthora sojae</i> strain KACC-48988</td><td>24</td><td>82M</td></tr>
<tr><td><i>Phytophthora sojae</i> strain KACC-48989</td><td>28</td><td>84M</td></tr>
<tr><td><i>Phytophthora sojae</i> strain PS-K1</td><td>24</td><td>81M</td></tr>
</tbody>
        </table>
        </div>

      </main>
    </>
  )
}
