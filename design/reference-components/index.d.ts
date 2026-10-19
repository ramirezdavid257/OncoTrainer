/* OncoTrainerDS — window.OncoTrainerDS */
import * as React from 'react';

export interface ButtonProps { variant?: 'primary' | 'secondary' | 'text' | 'destructive'; block?: boolean; disabled?: boolean; icon?: string; type?: 'button' | 'submit'; onClick?: () => void; children?: React.ReactNode; className?: string; }

export interface IconButtonProps { icon: string; label: string; onClick?: () => void; children?: React.ReactNode; className?: string; }

export interface TierBadgeProps { tier: 1 | 2 | 3; children?: React.ReactNode; className?: string; }

export interface StatusChipProps { status: 'aprobado' | 'revision' | 'disputa'; children?: React.ReactNode; className?: string; }

export interface DrugChipProps { name: string; family?: string; emphasis?: boolean; onClick?: () => void; className?: string; }

export interface TrialArm { label: string; value: string; }
export interface TrialStat { label: string; value: string; }
export interface TrialCardProps { name: string; year?: string; title?: string; design?: string; arms?: TrialArm[]; endpoint?: string; hr?: string; ci?: string; stats?: TrialStat[]; citation?: string; doi?: string; className?: string; }

export interface AnswerOptionProps { letter: string; state?: 'default' | 'selected' | 'correct' | 'incorrect'; onClick?: () => void; children?: React.ReactNode; className?: string; }

export interface FeedbackOther { letter: string; text: string; }
export interface FeedbackLink { label: string; href?: string; }
export interface FeedbackPanelProps { correct?: boolean; verdict?: string; xp?: number; guideline?: string; rationale?: React.ReactNode; others?: FeedbackOther[]; evidence?: FeedbackLink[]; onReport?: () => void; className?: string; }

export interface FlashcardProps { side?: 'front' | 'back'; category?: string; cardId?: string; question?: string; answer?: string; detail?: string; intervals?: { again: string; hard: string; good: string; easy: string }; onFlip?: () => void; onRate?: (rating: 'again' | 'hard' | 'good' | 'easy') => void; className?: string; }

export interface AlgorithmNodeProps { kind?: 'start' | 'decision' | 'outcome'; kicker?: string; title: string; sub?: string; reference?: string; isNew?: boolean; newLabel?: string; className?: string; }

export interface BranchLabelProps { tone?: 'yes' | 'no'; children?: React.ReactNode; className?: string; }

export interface AlgorithmConnectorProps { length?: number; className?: string; }

export interface ProgressMark { label: string; current?: boolean; }
export interface ProgressBarProps { label?: string; value: number; marks?: ProgressMark[]; className?: string; }

export interface CaseStepperProps { total: number; current: number; className?: string; }

export interface StreakPillProps { days: number; className?: string; }

export interface XpPillProps { points: string | number; className?: string; }

export interface LevelBadgeProps { code?: string; level: string; className?: string; }

export interface TabBarProps { active?: 'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil'; onChange?: (key: string) => void; className?: string; }

export interface SearchFieldProps { id?: string; label?: string; placeholder?: string; value?: string; defaultValue?: string; onChange?: (e: any) => void; className?: string; }

export interface FilterChipProps { selected?: boolean; onClick?: () => void; children?: React.ReactNode; className?: string; }

export interface ToggleProps { on?: boolean; label?: string; hint?: string; onChange?: (on: boolean) => void; className?: string; }

export interface SelectProps { id?: string; label?: string; options: string[]; value?: string; defaultValue?: string; onChange?: (e: any) => void; className?: string; }

export interface EmptyStateProps { icon?: string; title: string; body?: string; actionLabel?: string; onAction?: () => void; className?: string; }

export interface ToastProps { tone?: 'success' | 'alert'; actionLabel?: string; onAction?: () => void; children?: React.ReactNode; className?: string; }

export interface IconProps { name: string; size?: 'sm' | 'md'; strokeWidth?: number; className?: string; }
