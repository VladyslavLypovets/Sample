import {resolveMSLetterAmbiguity} from './resolveMSLetterAmbiguityInAddress'
import {resolveVULetterAmbiguity} from './resolveVULetterAmbiguity'
import {formatBuildingLetters} from './formatBuildingLetters'
import {normalizeBuildingLetter} from './normalizeBuildingLetter'
import {removePrepositions} from './removePrepositions'
import {abbreviateAddress} from './abbreviateAddress'
import {normalizeAddressTypes} from './normalizeAddressTypes'
import {normalizeSTAddressTypes} from './normalizeSTAddressTypes'
import {normalizeHyphenatedPlaceNames} from './normalizeHyphenatedPlaceNames'
import {normalizeUnclearPlaceNames} from './normalizeUnclearPlaceNames'
import {normalizeDistrictNames} from './normalizeDistrictNames'
import {normalizeRegionNames} from './normalizeRegionNames'
import {normalizeCityNames} from './normalizeCityNames'
import {normalizeCountryName} from './normalizeCountryName'
import {normalizePostalCode} from './normalizePostalCode'
import {convertMultiLetterUpperCaseToLower} from './convertMultiLetterUpperCaseToLower'
import {capitalizeLongWords} from './capitalizeLongWords'
import {normalizeKyivDistrictNames} from './normalizeKyivDistrictNames'
import {capitalizePartAfterDash} from './capitalizePartAfterDash'
import { normalizeWordWithOneLetterBeforeDot } from './normalizeWordWithOneLetterBeforeDot'
import { addExtraComas } from './addExtraComas'

export {
    resolveMSLetterAmbiguity,
    resolveVULetterAmbiguity,
    formatBuildingLetters,
    normalizeBuildingLetter,
    removePrepositions,
    abbreviateAddress,
    normalizeAddressTypes,
    normalizeSTAddressTypes,
    normalizeHyphenatedPlaceNames,
    normalizeUnclearPlaceNames,
    normalizeDistrictNames,
    normalizeRegionNames,
    normalizeCityNames,
    normalizeCountryName,
    normalizePostalCode,
    convertMultiLetterUpperCaseToLower,
    capitalizeLongWords,
    normalizeKyivDistrictNames,
    capitalizePartAfterDash,
    normalizeWordWithOneLetterBeforeDot,
    addExtraComas
}