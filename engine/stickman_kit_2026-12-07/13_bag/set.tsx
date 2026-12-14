import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Bag, BagMachine, Sheet, Bench, PatentWall} from '../../engine/kits/bags/bags';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {st.bags.map((b, i) => <Bag key={'b' + i} b={b} />)}
  {st.machines.map((m, i) => <BagMachine key={'m' + i} m={m} />)}
  {st.sheets.map((q, i) => <Sheet key={'s' + i} q={q} />)}
  {st.bench && <Bench {...st.bench} />}
  {st.wall > 0 && <PatentWall p={[2.4, 2.3, 3.6]} n={Math.min(27, st.wall)} ry={Math.PI} cols={6} />}
</>);
export const SetAfter: React.FC<P> = () => null;
