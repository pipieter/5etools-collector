import {
  AbilityBool,
  AbilityEnum,
  AbilityNumber,
  ArmorProficiency,
  Base,
  CasterProgression,
  ClassInternalFeature,
  ClassProficiencies,
  Consumes,
  Die,
  FeatureProgression,
  ID,
  LanguageProficiency,
  PreparedSpellsChange,
  SavingThrowProficiency,
  SkillProficiency,
  SkillToolLanguageProficiency,
  SRD,
  StartingEquipment,
  ToolProficiency,
  WeaponProficiency,
} from './internal/base';
import { Copyable } from './internal/copy';
import { Entry } from './internal/entry';
import { Nullable } from './internal/util';

export type ClassResourceValue =
  | string
  | number
  | { type: 'bonus'; value: number }
  | { type: 'bonusSpeed'; value: number }
  | { type: 'dice'; toRoll: Die[]; rollable: boolean };

export interface ClassTable {
  title?: string;
  colLabels: string[];
  rows?: ClassResourceValue[][];
  rowsSpellProgression?: number[][];
}

export interface SubclassTable extends ClassTable {
  subclasses?: ID[];
}

export type MulticlassRequirement = AbilityNumber | AbilityNumber[] | (AbilityNumber & { or: [AbilityNumber] });

export interface ClassStartingEquipment {
  additionalFromBackground: boolean;
  defaultData?: StartingEquipment[];
  default?: string[];
  entries?: Entry[];
  goldAlternative?: string;
}

export interface Multiclassing {
  proficienciesGained?: ClassProficiencies;
  requirements?: MulticlassRequirement;
}

export interface Sidekick extends Base, SRD {
  isSidekick: true;
  classFeatures: string[];
  casterProgression?: CasterProgression;
  cantripProgression?: number[];
  spellsKnownProgression?: number[];
  classTableGroups?: ClassTable[];
}

export interface ClassBase extends Base, SRD {
  primaryAbility?: AbilityBool[];
  hd: Die;
  proficiency: AbilityEnum[];
  spellcastingAbility?: AbilityEnum;
  casterProgression?: CasterProgression;
  preparedSpellsProgression?: number[];
  preparedSpellsChange?: PreparedSpellsChange;
  preparedSpells?: string;
  classSpells?: string[];
  cantripProgression?: number[];
  additionalSpells?: any[]; // TODO
  spellsKnownProgression?: number[];
  spellsKnownProgressionFixed?: number[];
  spellsKnownProgressionFixedByLevel?: any; // TODO
  spellsKnownProgressionFixedAllowLowerLevel?: boolean;
  featProgression?: FeatureProgression[];
  optionalfeatureProgression?: FeatureProgression[];
  startingProficiencies: ClassProficiencies;
  startingEquipment: ClassStartingEquipment;
  multiclassing?: Multiclassing;
  classTableGroups?: ClassTable[];
  classFeatures: (string | ClassInternalFeature)[];
  subclassTitle: string;
  itemMasteries?: boolean;
  itemMasteriesProgression?: Record<string, number>;
}

export interface ClassFeature extends Base, SRD {
  className: string;
  classSource: string;
  level: number;
  entries?: Entry[];
  consumes?: Consumes;
  isClassFeatureVariant?: boolean;
  header?: number;
  type?: string;
  expertise?: SkillToolLanguageProficiency[];
  languageProficiencies?: LanguageProficiency[];
  skillProficiencies?: SkillProficiency[];
  toolProficiencies?: ToolProficiency[];
  weaponProficiencies?: WeaponProficiency[];
  savingThrowProficiencies?: SavingThrowProficiency[];
  armorProficiencies?: ArmorProficiency[];
  immune?: string[];
  resist?: string[];
  vulnerable?: string[];
  conditionImmune?: string[];
}

export interface SubclassBase extends Base, SRD {
  className: string;
  shortName: string;
  classSource: string;
  additionalSpells?: any[]; // TODO
  subclassFeatures?: string[];
  featProgression?: FeatureProgression[];
  optionalfeatureProgression?: FeatureProgression[];
  spellcastingAbility?: AbilityEnum;
  casterProgression?: CasterProgression;
  cantripProgression?: number[];
  spellsKnownProgression?: number[];
  preparedSpellsProgression?: number[];
  preparedSpellsChange?: PreparedSpellsChange;
  subclassSpells?: (string | { className: string; classSource: string })[];
  subSubclassSpells?: Record<string, string[]>;
  subclassTableGroups?: SubclassTable[];
}

export interface SubclassFeatureBase extends ClassFeature {
  subclassShortName: string;
  subclassName?: string;
  subclassSource: string;
}

export type SubclassFeature = SubclassFeatureBase | Copyable<SubclassFeatureBase>;

export type ReskinBaseClass = ClassBase & {
  // Used for WoW classes
  reskinOf: string[];
  isHero: boolean;
  includeSubclassesFrom: string[];
};
export type Class = ClassBase | Copyable<ClassBase> | ReskinBaseClass | Copyable<ReskinBaseClass>;
export type Subclass = SubclassBase | Copyable<SubclassBase>;
