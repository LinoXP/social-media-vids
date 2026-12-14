import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Weather, Calendar} from '../../engine/kits/streetcar/streetcar';
import {Snowfield, Fish, Rod, FoodBox, Plates, FreezerCase} from '../../engine/kits/arctic/arctic';
import {AX, HOLE, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  <Snowfield c={[AX + 30, 0, 10]} r={75} hole={HOLE} />
  {st.fish.map((q, i) => <Fish key={'f' + i} f={q} />)}
  {st.rod && <Rod p={st.rod.p} to={st.rod.to} />}
  {st.boxes.map((b, i) => <FoodBox key={'b' + i} b={b} />)}
  {st.plates !== null && <Plates p={[1.0, 0, 2.7]} ry={Math.PI} press={st.plates} />}
  {st.freezer > 0 && <FreezerCase p={[0.4, 0, 2.6]} ry={Math.PI} k={st.freezer} />}
  {st.cal && <Calendar {...st.cal} />}
</>);
export const SetAfter: React.FC<P> = ({f, st, cam}) => <Weather w={st.weather} f={f} cam={cam} />;
