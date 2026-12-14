import { Flags as _Flags } from "./Flags"
import { flatten as _flatten } from "./flatten"
import { get as _get } from "./get"
import { has as _has } from "./has"
import { merge as _merge } from "./merge"
import { parse as _parse } from "./parse"
import { reduce as _reduce } from "./reduce"
import { remove as _remove } from "./remove"
import { set as _set } from "./set"
import { stringify as _stringify } from "./stringify"
import { unset as _unset } from "./unset"

export namespace flagly {
	export import Flags = _Flags
	export const flatten = _flatten
	export const get = _get
	export const has = _has
	export const merge = _merge
	export const parse = _parse
	export const reduce = _reduce
	export const remove = _remove
	export const set = _set
	export const stringify = _stringify
	export const unset = _unset
}
