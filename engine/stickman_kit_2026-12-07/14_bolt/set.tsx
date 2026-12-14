import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {Weather} from '../../engine/kits/streetcar/streetcar';
import {Tree, Bolt, CarShell, Clouds} from '../../engine/kits/storm/storm';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  {st.tree && <Tree p={st.tree.p} burn={st.tree.burn} sway={st.tree.sway} />}
  {st.cars[0] && <CarShell p={st.cars[0].p} ry={st.cars[0].ry} k={st.shell} />}
  {st.bolts.map((b, i) => <Bolt key={'b' + i} to={b.to} k={b.k} seed={b.seed} w={b.w} />)}
  <Clouds dark={st.clouds} />
</>);
export const SetAfter: React.FC<P> = ({f, st, cam}) => <Weather w={st.weather} f={f} cam={cam} />;
