import type { ReactElement } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { Mbx3dName } from './index.js';
export { names3d, icon3dForCategory } from './index.js';
export type { Mbx3dName } from './index.js';
export type Mbx3dIconProps = { name: Mbx3dName; size?: number; radius?: number; style?: StyleProp<ViewStyle> };
export declare function Mbx3dIcon(props: Mbx3dIconProps): ReactElement;
