import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {ThingsView} from '../../engine/kits/downtown/street';
import {Tank, Rivets, El, Wave, Flood, Pail, Doc} from '../../engine/kits/flood/flood';
import {TK, ELZ, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod, cam}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  <Tank p={TK} {...st.tank} />
  <Rivets o={TK} t={st.rivetT} />
  <El z={ELZ} bend={st.elBend} x0={0} />
  {st.wave && <Wave x0={-40} x1={40} z={st.wave.z} h={st.wave.h} />}
  <Flood level={st.flood} />
  {st.pails.map((q, i) => <Pail key={i} p={q.p} fill={q.fill} />)}
  {st.docs.map((q, i) => <Doc key={'d' + i} q={q} />)}
  <ThingsView t={st.things} f={f} cam={cam} />
</>);
export const SetAfter: React.FC<P> = () => null;
