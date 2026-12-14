import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {Streetcar, Rails, SnowGround, Weather, CarGlass, Paper, Calendar} from '../../engine/kits/streetcar/streetcar';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  {st.glass.map((w, i) => <CarGlass key={'g' + i} w={w} />)}
  {st.papers.map((q, i) => <Paper key={'p' + i} q={q} />)}
  {st.cal && <Calendar {...st.cal} />}
  {st.tram && <><Rails z={st.tram.p[2]} /><Streetcar t={st.tram} /></>}
  {st.snowK > 0 && <SnowGround k={st.snowK} />}
</>);
export const SetAfter: React.FC<P> = ({f, st, cam}) => <Weather w={st.weather} f={f} cam={cam} />;
