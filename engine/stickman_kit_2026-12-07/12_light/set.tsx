import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {Streetcar, Rails} from '../../engine/kits/streetcar/streetcar';
import {Signal, Morgan, Booth} from '../../engine/kits/signals/signals';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod, cam}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  {st.signals.map((s, i) => <Signal key={'s' + i} s={s} />)}
  {st.morgan && <Morgan m={st.morgan} />}
  {st.booth && <Booth b={st.booth} />}
  {st.tram && <><Rails z={st.tram.p[2]} /><Streetcar t={st.tram} /></>}
  <ThingsView t={st.things} f={f} cam={cam} />
</>);
export const SetAfter: React.FC<P> = () => null;
