// AUTO-GENERATED from backend binding metadata. Do not edit.
// Regenerate with `pnpm codegen` in frontend/.

/** A registry-stored object referenced by id; never the value itself. */
export type Handle<T extends string> = string & { readonly __ref: T };

export type AcceptingPetriNetHandle = Handle<"AcceptingPetriNet">;
export type AnnotatedOcpnHandle = Handle<"AnnotatedOcpn">;
export type EvaluateBoxTreeResultHandle = Handle<"EvaluateBoxTreeResult">;
export type EventLogHandle = Handle<"EventLog">;
export type EventLogActivityProjectionHandle = Handle<"EventLogActivityProjection">;
export type OCELHandle = Handle<"OCEL">;
export type ObjectCentricPetriNetHandle = Handle<"ObjectCentricPetriNet">;
export type ReflowResultHandle = Handle<"ReflowResult">;
export type SlimLinkedOCELHandle = Handle<"SlimLinkedOCEL">;

export type BindingBoxTreeNode = ({
/**
 * @minItems 2
 * @maxItems 2
 */
Box: [BindingBox, number[]]
} | {
/**
 * @minItems 2
 * @maxItems 2
 */
OR: [number, number]
} | {
/**
 * @minItems 2
 * @maxItems 2
 */
AND: [number, number]
} | {
NOT: number
})

export type Constraint = ({
filter: Filter
type: "Filter"
} | {
filter: SizeFilter
type: "SizeFilter"
} | {
child_names: string[]
type: "SAT"
} | {
child_names: string[]
type: "ANY"
} | {
child_names: string[]
type: "NOT"
} | {
child_names: string[]
type: "OR"
} | {
child_names: string[]
type: "AND"
})

export type Filter = ({
event: EventVariable
filterLabel?: (FilterLabel | null)
object: ObjectVariable
qualifier?: (string | null)
type: "O2E"
} | {
filterLabel?: (FilterLabel | null)
object: ObjectVariable
other_object: ObjectVariable
qualifier?: (string | null)
type: "O2O"
} | {
from_event: EventVariable
max_seconds?: (number | null)
min_seconds?: (number | null)
to_event: EventVariable
type: "TimeBetweenEvents"
} | {
type: "NotEqual"
var_1: Variable
var_2: Variable
} | {
attribute_name: string
event: EventVariable
type: "EventAttributeValueFilter"
value_filter: ValueFilter
} | {
at_time: ObjectValueFilterTimepoint
attribute_name: string
object: ObjectVariable
type: "ObjectAttributeValueFilter"
value_filter: ValueFilter
} | {
cel: string
type: "BasicFilterCEL"
})

export type EventVariable = number
/**
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 * 
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 */

export type FilterLabel = ("IGNORED" | "INCLUDED" | "EXCLUDED")

export type ObjectVariable = number

export type Variable = ({
Event: EventVariable
} | {
Object: ObjectVariable
})

export type ValueFilter = ({
max?: (number | null)
min?: (number | null)
type: "Float"
} | {
max?: (number | null)
min?: (number | null)
type: "Integer"
} | {
is_true: boolean
type: "Boolean"
} | {
is_in: string[]
type: "String"
} | {
from?: (string | null)
to?: (string | null)
type: "Time"
})

export type ObjectValueFilterTimepoint = ({
type: "Always"
} | {
type: "Sometime"
} | {
event: EventVariable
type: "AtEvent"
})

export type SizeFilter = ({
child_name: string
max?: (number | null)
min?: (number | null)
type: "NumChilds"
} | {
child_names: string[]
type: "BindingSetEqual"
} | {
child_name_with_var_name: [string, Variable][]
type: "BindingSetProjectionEqual"
} | {
child_name: string
max?: (number | null)
min?: (number | null)
type: "NumChildsProj"
var_name: Variable
} | {
cel: string
type: "AdvancedCEL"
})

export interface BindingBox {
constraints: Constraint[]
evVarLabels?: {
[k: string]: FilterLabel
}
filters: Filter[]
labels?: LabelFunction[]
newEventVars: {
/**
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 */
[k: string]: string[]
}
newObjectVars: {
/**
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 */
[k: string]: string[]
}
obVarLabels?: {
[k: string]: FilterLabel
}
sizeFilters: SizeFilter[]
}

export interface LabelFunction {
cel: string
label: string
}

export type DatabaseType = ("SQLite" | "DuckDB")

export interface TableMappings {
/**
 * E2O junction table. Defaults to `event_object` to match the OCEL SQL
 * schema produced by `process_mining`'s exporter.
 */
e2o_table?: string
event_tables?: {
[k: string]: string
}
/**
 * O2O junction table. Defaults to `object_object` (same exporter).
 */
o2o_table?: string
object_tables?: {
[k: string]: string
}
}

export interface BindingBoxTree {
edgeNames: [[number, number], string][]
nodes: BindingBoxTreeNode[]
}

export interface CountConstraintOptions {
coverFraction: number
eventTypes: string[]
objectTypes: string[]
}

export interface EventuallyFollowsConstraintOptions {
coverFraction: number
objectTypes: string[]
}

export interface ORConstraintOptions {
coverFraction: number
eventTypes: string[]
objectTypes: string[]
}

export interface ParentRow {
events: [EventVariable, string][]
objects: [ObjectVariable, string][]
}

export type LabelValue = ({
type: "string"
value: string
} | {
type: "int"
value: number
} | {
type: "float"
value: number
} | {
type: "bool"
value: boolean
} | {
type: "null"
})

export type ViolationReason = (("NoChildrenOfORSatisfied" | "LeftChildOfANDUnsatisfied" | "RightChildOfANDUnsatisfied" | "BothChildrenOfANDUnsatisfied" | "ChildrenOfNOTSatisfied" | "ChildNotSatisfied" | "UnknownChildSet") | {
TooFewMatchingEvents: number
} | {
TooManyMatchingEvents: number
} | {
ConstraintNotSatisfied: number
})

export interface BindingRow {
/**
 * For each node of [`EvalPageRequest::child_nodes`], the number of its rows that extend this
 * row.
 */
childCounts?: (number[] | null)
events: [EventVariable, string][]
labels: [string, LabelValue][]
objects: [ObjectVariable, string][]
violation?: (ViolationReason | null)
}

export interface NodeSummary {
situationCount: number
situationViolatedCount: number
}

export type OCDeclareArcType = ("AS" | "EF" | "EP" | "DF" | "DP")

/**
 * Options for the automatic discovery of OC-DECLARE constraints
 */

export type ObjectTypeAssociation = ({
/**
 * The object type
 */
object_type: string
type: "Simple"
} | {
/**
 * First object type (for source event)
 */
first: string
/**
 * Specifies the direction of the O2O relationship.
 * 
 * If reversed is `False`, `(first,second)` is considered
 */
reversed: boolean
/**
 * Second object type (for target event)
 */
second: string
type: "O2O"
})

/**
 * OC-DECLARE Constraint arc/edge between two nodes (i.e., activities)
 */

export interface OCDeclareArcLabel {
/**
 * All (there must be the specified number of relevant target events involving all of the objects of this type involved in the source event)
 */
all: ObjectTypeAssociation[]
/**
 * Any (there must be the specified number of relevant target events involving at least one of the objects of this type involved in the source event)
 */
any: ObjectTypeAssociation[]
/**
 * Each (for each object of that type separately, there must be the specified number of relevant target events)
 */
each: ObjectTypeAssociation[]
}

export interface AttrValueCount {
count: number
value: string
}

export interface ElementRelations {
/**
 * Events relating to this object through E2O, oldest first. Empty for an event.
 */
events: RelatedEvent[]
/**
 * Objects relating to this object through O2O. Empty for an event.
 */
incoming_objects: RelatedElement[]
num_events: number
num_incoming_objects: number
num_objects: number
/**
 * Objects the element relates to through E2O (for an event) or O2O (for an object), in OCEL
 * order.
 */
objects: RelatedElement[]
}

export interface RelatedEvent {
id: string
qualifier: string
time: string
type_name: string
}

export interface RelatedElement {
id: string
qualifier: string
type_name: string
}

export interface EventWithIndex {
event: OCELEvent
index: number
}
/**
 * OCEL Event
 */

export interface OCELEvent {
/**
 * Event attributes
 */
attributes?: OCELEventAttribute[]
/**
 * Event ID
 */
id: string
/**
 * E2O (Event-to-Object) relationships
 */
relationships?: OCELRelationship[]
/**
 * `DateTime` when event occured
 */
time: string
/**
 * Event Type (referring back to the `name` of an [`OCELType`])
 */
type: string
}
/**
 * OCEL Event Attributes
 */

export interface OCELEventAttribute {
/**
 * Name of event attribute
 */
name: string
/**
 * Value of attribute
 */
value: (number | boolean | string | null)
}
/**
 * OCEL Relationship (qualified; referring back to an [`OCELObject`])
 */

export interface OCELRelationship {
/**
 * ID of referenced [`OCELObject`]
 */
objectId: string
/**
 * Qualifier of relationship
 */
qualifier: string
}

export interface ObjectWithIndex {
index: number
object: OCELObject
}
/**
 * OCEL Object
 */

export interface OCELObject {
/**
 * Object attributes
 */
attributes?: OCELObjectAttribute[]
/**
 * Object ID
 */
id: string
/**
 * O2O (Object-to-Object) relationships
 */
relationships?: OCELRelationship[]
/**
 * Object Type (referring back to thte `name` of an [`OCELType`])
 */
type: string
}
/**
 * OCEL Object Attribute
 * 
 * Describing a named value _at a certain point in time_
 */

export interface OCELObjectAttribute {
/**
 * Name of attribute
 */
name: string
/**
 * Time of attribute value
 */
time: string
/**
 * Value of attribute
 */
value: (number | boolean | string | null)
}
/**
 * OCEL Relationship (qualified; referring back to an [`OCELObject`])
 */

export type GraphNode = (OCELEvent | OCELObject)

export interface OCELGraph {
/**
 * Ids of the nodes whose relations are all in the graph. The others can be expanded further.
 */
expanded: string[]
links: GraphLink[]
nodes: GraphNode[]
/**
 * Whether nodes within `max_distance` were left out to stay within `max_nodes`.
 */
truncated: boolean
}

export interface GraphLink {
qualifier: string
source: string
target: string
}
/**
 * OCEL Event
 */

export interface OCELType {
/**
 * Attributes (defining the _type_ of values)
 */
attributes?: OCELTypeAttribute[]
/**
 * Name
 */
name: string
}
/**
 * OCEL Attribute types
 */

export interface OCELTypeAttribute {
/**
 * Name of attribute
 */
name: string
/**
 * Type of attribute
 */
type: string
}

export type SelectionMode = ("All" | "First" | "Last" | "Closest")
/**
 * Temporal filter applied along discovered paths.
 */

export type TemporalMode = ("None" | "Forward" | "Bounded")

/**
 * Options for recomputing a single schema's detail.
 */

export interface PathTypeRef {
is_event: boolean
name: string
}

export interface PathSchemaDetail {
/**
 * Total number of connections (the `connections` list below may be capped).
 */
connection_count: number
connections: PathConnection[]
coverage: number
exclusivity: number
path_count: number
reach: number
schema: string
selectivity: number
/**
 * Distinct sources per target over all target entities (0 for targets reached by none).
 */
sources_per_target: number[]
support: number
/**
 * Distinct targets per source over all source entities (0 for sources with none).
 */
targets_per_source: number[]
throughput?: (ThroughputStats | null)
/**
 * Per-connection source-to-target durations in seconds (for the histogram).
 */
throughput_seconds: number[]
}
/**
 * A single discovered connection between two entities.
 */

export interface PathConnection {
source_id: string
source_time?: (string | null)
target_id: string
target_time?: (string | null)
}
/**
 * Throughput time statistics (seconds) over event-to-event connections.
 */

export interface ThroughputStats {
max: number
mean: number
median: number
min: number
}

export interface PathSchemaRow {
coverage: number
/**
 * Index of the connection-equivalence class this schema belongs to.
 */
equivalence_class: number
exclusivity: number
/**
 * Enumeration index (stable for given source/target/max_length/allowed_types); used for detail lookups.
 */
index: number
is_dead: boolean
length: number
limit_reached: boolean
path_count: number
reach: number
schema: string
selectivity: number
selectivity_pruned: boolean
source: PathTypeRef
support: number
target: PathTypeRef
throughput?: (ThroughputStats | null)
}
/**
 * A reference to an OCEL type: an event type or object type, by name. Mirrors rust4pm's
 * `TypeRef` (event and object type names are not disjoint, so the kind is carried along).
 */

export interface PathSchemaStep {
qualifier: string
reverse: boolean
source: PathTypeRef
target: PathTypeRef
}

export interface PathTypeEdge {
qualifier: string
source: PathTypeRef
target: PathTypeRef
}
/**
 * A reference to an OCEL type: an event type or object type, by name. Mirrors rust4pm's
 * `TypeRef` (event and object type names are not disjoint, so the kind is carried along).
 */

export interface PathTypeNode {
/**
 * Number of entities of this type.
 */
count: number
is_event: boolean
name: string
}

export interface CostFunction {
/**
 * Default cost for a log move (log event not matched by model)
 */
log_move_cost: number
/**
 * Default cost for a model move (visible transition fires without matching log event)
 */
model_move_cost: number
/**
 * Default cost for a silent/tau move
 */
silent_move_cost: number
/**
 * Default cost for a synchronous move
 */
sync_move_cost: number
}

export type AlignmentMove = ({
SyncMove: {
/**
 * The label of the transition (and activity of the event)
 */
label: string
/**
 * Index of the event in the trace
 */
trace_event_index: number
/**
 * The transition that was fired
 */
transition: number
}
} | {
ModelMove: {
/**
 * The label of the transition (`None` if it is silent)
 */
label?: (string | null)
/**
 * The transition that was fired
 */
transition: number
}
} | {
LogMove: {
/**
 * Index of the event in the trace
 */
trace_event_index: number
}
})

/**
 * Alignment Result
 */

export type AlignmentError = ({
SearchError: SearchError
} | {
SyncProdNetConstructionFailed: SyncProdNetConstructionError
})
/**
 * Reason [`search`] found no path
 */

export type SearchError = ("LimitReached" | "MemoryLimitReached" | "Unreachable" | "MaxEdgeCostTooLarge" | "Cancelled")
/**
 * Error when constructing the sync product net
 */

export type SyncProdNetConstructionError = ({
InvalidPlaceInMarking: PlaceID
} | {
ArcWeightTooLarge: number
} | {
/**
 * @minItems 2
 * @maxItems 2
 */
MarkingTooLarge: [PlaceID, number]
} | {
TraceTooLong: number
})
/**
 * Id of a place, handed out by its [`PetriNet`] in creation order
 */

export type PlaceID = number

/**
 * Alignment result for a single trace variant
 */

export interface AlignmentResult {
/**
 * Total cost of the alignment
 */
cost: number
/**
 * The sequence of alignment moves
 */
moves: AlignmentMove[]
/**
 * Number of states visited during search, summed over both search directions
 */
states_visited: number
}

export type DfgNodeRef = ({
kind: "start"
} | {
kind: "end"
} | {
kind: "activity"
name: string
})
/**
 * How many objects of a type an event has, as OC-DECLARE's involvement classes: at least none
 * or one, at most one or several.
 */

export type InvolvementCard = ("0..1" | "0..*" | "1..1" | "1..*")
/**
 * Primary flow direction of the layered layout. Default [`Direction::LeftRight`].
 * 
 * The output is in screen coordinates either way (`x` right, `y` down). The direction decides
 * which axis the layers advance along. Options named in flow terms ([`crate::Margins`],
 * [`LoopSide`], [`PortSides`]) turn with it. Port hints ([`crate::PortHint`]) and the output
 * do not.
 * 
 * ```
 * use graphlay::{layout, Direction, GraphBuilder, LayoutOptions, Size};
 * 
 * let mut b = GraphBuilder::new();
 * let a = b.add_box(Size::new(100.0, 40.0));
 * let c = b.add_box(Size::new(100.0, 40.0));
 * b.connect(a, c);
 * let g = b.build();
 * let mut o = LayoutOptions::layered_default();
 * 
 * o.direction = Direction::LeftRight; // the default
 * let across = layout(&g, &o)?;
 * let gap = across.nodes[1].center.x - across.nodes[0].center.x - 100.0;
 * assert!((gap - o.spacing.layer_gap).abs() < 0.5);
 * 
 * o.direction = Direction::TopBottom;
 * let down = layout(&g, &o)?;
 * // The same layer gap, now between a 40px-tall box and the one below it.
 * let gap = down.nodes[1].center.y - down.nodes[0].center.y - 40.0;
 * assert!((gap - o.spacing.layer_gap).abs() < 0.5);
 * # Ok::<(), graphlay::LayoutError>(())
 * ```
 * 
 * There is no `BottomTop` or `RightLeft`. Mirroring the layer axis would reverse the handedness
 * the order axis, port sides and routing repairs assume.
 */

export type Direction = ("leftright" | "topbottom")

/**
 * How a [`DirectlyFollowsGraph`] is turned into a [`Graph`].
 */

export interface AnnotationsFor_DfgNodeRef {
/**
 * By edge.
 */
edges: [[DfgNodeRef, DfgNodeRef], EdgeAnnotation][]
/**
 * By node, as one more line in the node.
 */
nodes: [DfgNodeRef, NodeAnnotation][]
}
/**
 * How an edge is labeled, weighted and drawn, instead of the model's defaults.
 */

export interface EdgeAnnotation {
/**
 * Replaces the edge's label, e.g., its count. An empty string draws no label.
 */
label?: (string | null)
/**
 * Line width in px, which the layout also keeps between edges sharing a port. A width that is
 * not finite and `>= 0` is ignored, so the edge keeps the model's width.
 */
thickness?: (number | null)
/**
 * Layout weight. A heavier edge is drawn shorter and straighter. A weight that is not finite
 * and `> 0` is ignored, so the edge keeps the model's weight.
 */
weight?: (number | null)
}
/**
 * A line a node shows under its label, e.g., an average duration.
 */

export interface NodeAnnotation {
/**
 * The line's text. An empty string draws no line.
 */
label?: (string | null)
}
/**
 * An object type drawn as a badge in the node of an activity, e.g., one that takes part without
 * places or edges of its own, alone or after the badge of the type it follows from.
 */

export interface TypeBadge {
/**
 * How many objects of `object_type` an event has. `None` draws one disc with a solid
 * border, as `"1..1"`.
 */
card?: (InvolvementCard | null)
/**
 * The object type the badge follows from, drawn as a disc and an arrow before the badges
 * that follow from it.
 */
from?: (string | null)
/**
 * How many objects of `from` an event has. A group takes that of its first badge.
 */
from_card?: (InvolvementCard | null)
/**
 * The object type the badge stands for.
 */
object_type: string
}
/**
 * Everything that steers one layout run.
 */

export interface LayoutOptions {
compaction?: CompactionOptions
coords?: CoordOptions
cycles?: CycleOptions
/**
 * Which way the layers advance.
 */
direction?: ("leftright" | "topbottom")
/**
 * How hard the engine works, as one dial. See [`Effort`].
 */
effort?: ("fast" | "balanced" | "thorough" | {
custom: EffortBudget
})
labels?: LabelOptions
limits?: Limits
order?: OrderOptions
routing?: Routing
/**
 * Seed for the crossing minimisation's restarts and kicks. The same seed gives the same
 * drawing. 32 bits so it survives JSON in JavaScript. Default [`DEFAULT_SEED`].
 */
seed?: number
/**
 * How node positions given as seeds steer the layout.
 */
seed_mode?: ("placement" | "structure")
self_loops?: SelfLoopOptions
spacing?: Spacing
tuning?: Tuning
wrap?: WrapOptions
}
/**
 * Whether and how the cross axis is compacted afterwards.
 */

export interface CompactionOptions {
/**
 * Whether the cross axis is compacted after placement.
 */
mode?: ("none" | "priority")
}
/**
 * Cross-axis placement behaviour.
 */

export interface CoordOptions {
/**
 * Keep each branch off the main path in a band of its own, so one branch never slides into
 * a sibling's row. Default `true`. Graphs without a main path (several flows, caller seeds,
 * group lanes) are unaffected.
 */
branch_bands?: boolean
/**
 * How a fork/join block's branches are drawn. See [`BranchStyle`]. Default
 * [`BranchStyle::Free`], but [`LayoutOptions::layered_default`] and
 * [`LayoutOptions::process_map`] use [`BranchStyle::StraightMain`].
 */
branch_style?: ("free" | "straight_main" | "symmetric")
/**
 * Which optimiser places the order axis. Default [`Placement::NetworkSimplex`].
 */
placement?: ("brandes_koepf" | "network_simplex")
/**
 * Centre a first- or last-layer terminal on the weighted median of its neighbours, so it
 * sits over its main flow. Default `false`, `true` in [`LayoutOptions::process_map`].
 */
terminal_centering?: boolean
}
/**
 * Which edges of a cyclic graph are drawn against the flow.
 */

export interface CycleOptions {
/**
 * Which edges of a cycle are drawn backwards.
 */
strategy?: ("minimum_reversal" | "follow_flow")
/**
 * Reverse a backward edge together with its return path (up to three edges through nodes
 * with one edge in and one out), so a loop's redo path lies between the loop's entry and exit
 * with its arrows pointing back. Default `true`.
 */
whole_returns?: boolean
}
/**
 * The iteration counts one [`Effort`] resolves to.
 */

export interface EffortBudget {
/**
 * Brute-force permutation cap ([`OrderTuning::exhaustive_layer_max`]).
 */
exhaustive_layer_max?: number
/**
 * Rejected kicks per layer before the local search gives up on it
 * ([`OrderTuning::kick_patience`]).
 */
kick_patience?: number
/**
 * Ordering restarts ([`OrderTuning::seeds`]).
 */
order_seeds?: number
/**
 * Sweeps per restart ([`OrderTuning::sweeps`]).
 */
order_sweeps?: number
/**
 * Channel pull-in rounds, applied only when [`CoordTuning::pullin_rounds`] is non-zero.
 */
pullin_rounds?: number
/**
 * Sifting rounds per wide layer ([`OrderTuning::sifting_rounds`]).
 */
sifting_rounds?: number
}
/**
 * How edge labels are given room, and where they end up.
 */

export interface LabelOptions {
/**
 * Clear space a label tries to keep from node boxes, other labels and other edges. Soft: A
 * position with less clearance is penalised for the shortfall. Default 4.
 */
clearance?: number
/**
 * How the final position is chosen.
 */
placement?: ("gap_centre" | "candidates")
/**
 * When a layer gap is widened to hold a label.
 */
reservation?: ("always" | "when_needed" | "never")
}
/**
 * Input size limits. Exceeding one is an error instead of unbounded time.
 */

export interface Limits {
/**
 * Largest accepted routing-waypoint count (one per layer a long edge passes), checked after
 * layering. [`crate::LayoutError::TooLarge`] names it `"routing waypoints"`.
 */
max_dummies?: (number | null)
/**
 * Largest accepted edge count.
 */
max_edges?: (number | null)
/**
 * Largest accepted node count.
 */
max_nodes?: (number | null)
}
/**
 * Crossing-minimisation heuristic and lane budgets.
 */

export interface OrderOptions {
/**
 * How much wider the order axis may get, in percent, when the group bands are stacked into
 * disjoint slots. Default 0, which leaves the bands where the coordinate phases put them.
 * 
 * The stack is compressed to fit this budget, letting wide bands overlap at their edges.
 */
group_lane_area_percent?: number
/**
 * Crossings the lane pass may add to put each group ([`crate::Node::group`]) in a band of
 * its own, as a percentage of the crossings ordering left, plus
 * [`OrderTuning::group_lane_budget_floor`]. Default 0.
 * 
 * A banding that costs nothing is always taken. For clear lanes, try 100 here, a floor of 8
 * and [`OrderOptions::group_lane_area_percent`] of 50.
 */
group_lane_budget_percent?: number
/**
 * Whether group lanes are a preference traded against the two budgets above
 * ([`GroupLanes::Soft`], the default) or required swimlanes ([`GroupLanes::Strict`]).
 */
group_lanes?: ("soft" | "strict")
/**
 * Which one-sided heuristic the sweeps sort by. See [`OrderHeuristic`].
 */
heuristic?: ("barycenter" | "median" | "alternate")
}
/**
 * Routing style, bundling and port choices.
 */

export interface Routing {
/**
 * Route parallel edges with the same endpoints as one edge, then split it into offset lanes.
 * Default `true`. When off, each is routed separately and they can scatter across corridors.
 */
bundle_parallel?: boolean
/**
 * Which nodes pack a border's ends around its middle. See [`PortCentring`]. Default
 * [`PortCentring::Round`].
 */
centre_ports?: ("off" | "round" | "all")
/**
 * Room reserved per riser in a layer gap. A gap where `k` edges change height is widened to
 * at least `(k + 1) * lane_gap`, so risers never merge into one thick line. Default 8.
 */
lane_gap?: number
/**
 * Draw a node's forks (edges leaving it) or joins (edges reaching it) on one shared trunk
 * that branches at a common riser. Default [`MergeEdges::None`]. Orthogonal routing only.
 * It moves no node, and edges with a port hint are never merged.
 * 
 * ```
 * use graphlay::{layout, GraphBuilder, LayoutOptions, MergeEdges, Size};
 * 
 * let mut b = GraphBuilder::new();
 * let split = b.add_box(Size::new(80.0, 40.0));
 * for _ in 0..3 {
 *     let branch = b.add_box(Size::new(80.0, 40.0));
 *     b.connect(split, branch);
 * }
 * let mut o = LayoutOptions::layered_default();
 * o.routing.merge_edges = MergeEdges::Forks;
 * let l = layout(&b.build(), &o)?;
 * 
 * // All three edges leave `split` from one point, and branch where the junctions say.
 * assert!(l.edges.iter().all(|e| e.points[0] == l.edges[0].points[0]));
 * assert!(!l.junctions.is_empty());
 * # Ok::<(), graphlay::LayoutError>(())
 * ```
 */
merge_edges?: ("none" | "forks" | "joins" | "both")
/**
 * How readily an edge end may attach to a border across the layout axis instead of the one
 * facing the edge's direction. See [`PortSides`]. [`crate::Node::port_sides`] overrides it
 * per node. Default [`PortSides::Any`], but [`LayoutOptions::layered_default`] and
 * [`LayoutOptions::process_map`] use [`PortSides::FacingPreferred`].
 */
port_sides?: ("any" | "facing_only" | "facing_preferred" | "long_edges_any")
/**
 * How edges are drawn between their ports. Default [`RoutingStyle::Orthogonal`].
 */
style?: ("orthogonal" | "diagonal")
}
/**
 * How self-loops are placed and drawn.
 */

export interface SelfLoopOptions {
/**
 * Depth step between two loops stacked on one node, so `k` loops nest. Default 10, the
 * [`Spacing::self_loop_gap`] default.
 */
gap?: number
/**
 * Clear space between the outer run of a loop and its own label box. Default 4.
 */
label_gap?: number
/**
 * Which border the loops bump out of. Default [`LoopSide::Auto`].
 */
side?: ("cross_positive" | "cross_negative" | "along_positive" | "auto")
/**
 * How far the innermost loop reaches beyond the node's border. Default 15, the
 * [`Spacing::stub`] default, so a loop leaves its port by the same run as an ordinary edge.
 */
size?: number
}
/**
 * Gaps and clearances.
 */

export interface Spacing {
/**
 * Clear space between the strokes of two lanes in one parallel-edge bundle. Default 8.
 */
bundle_lane_gap?: number
/**
 * Extra room along a compound's top border, on top of [`Spacing::compound_padding`], for a
 * title. Default 0.
 */
compound_header?: number
/**
 * Room between a compound's border and its children's drawing, on every side
 * ([`crate::Node::parent`]). Default 20.
 */
compound_padding?: number
/**
 * Between a routing track and its order-axis neighbour. Default 30, tighter than `node_gap`
 * because a track is a line.
 */
dummy_gap?: number
/**
 * Extra layer gap beyond an edge label's own layer-axis extent, so the edge has room for
 * the label and its arrow marker. Default 24.
 */
edge_label_margin?: number
/**
 * Clear space between two edge labels stacked in one layer gap. Default 6.
 */
edge_label_stack_gap?: number
/**
 * Padding around each cell of the grid that holds edgeless nodes, and the gap between that
 * grid and the connected drawing above it. Default 46.
 */
isolated_gap?: number
/**
 * Column cap for the isolated-node grid. Further nodes wrap into new rows. Default 24.
 */
isolated_max_columns?: number
/**
 * Between layer columns, on the layer axis. Default 54.
 * 
 * A left-to-right drawing's width grows with `n_layers * (node_w + layer_gap)`, so lower
 * this to narrow it.
 */
layer_gap?: number
/**
 * Gap on either side of a layer whose nodes are all at most half [`Spacing::layer_gap`] deep
 * along the flow, e.g., silent transitions. Default 38, capped at `layer_gap`.
 */
narrow_layer_gap?: number
/**
 * Between two real nodes in one layer, on the order axis. Default 46.
 */
node_gap?: number
/**
 * Minimum port-to-port separation along one border. Default 18.
 */
port_gap?: number
/**
 * Clear space between the strokes of two adjacent ports, on top of half of each stroke's
 * width. Default 14. Raise it for thick strokes.
 */
port_stroke_clear?: number
/**
 * Order-axis gap [`crate::reroute()`] uses instead of [`Spacing::node_gap`]. Default 46.
 * 
 * A reroute keeps the caller's coordinates and runs no compaction, so a compaction preset's
 * tight `node_gap` would leave it cramped.
 */
reroute_node_gap?: number
/**
 * Depth step between two self-loops stacked on one node border. Default 10, also the
 * default of [`SelfLoopOptions::gap`].
 */
self_loop_gap?: number
/**
 * Straight run out of a port before the first bend. Default 15.
 */
stub?: number
}
/**
 * The engine's internal iteration counts, budgets and thresholds. See [`Tuning`].
 */

export interface Tuning {
compaction?: CompactionTuning
coords?: CoordTuning
labels?: LabelTuning
order?: OrderTuning
routing?: RoutingTuning
wrap?: WrapTuning
}
/**
 * Priority compaction's rounds.
 */

export interface CompactionTuning {
/**
 * Rounds of rigid per-layer offsetting. Default 24.
 */
offset_rounds?: number
/**
 * Rounds of per-node refinement inside the packed envelope. Default 8.
 */
refine_rounds?: number
}
/**
 * The coordinate phases' rounds and budgets.
 */

export interface CoordTuning {
/**
 * How much wider than the balanced placement one of Brandes-Kopf's four biased passes may
 * be and still be chosen, in percent. Default 20.
 */
balance_width_slack?: number
/**
 * Rounds of the [`BranchStyle`] pass. Each round walks every block innermost-first and
 * stops early once a round aligns nothing new. Default 3.
 */
branch_rounds?: number
/**
 * Pixels of layer width one removed staircase step is worth when chain flattening pushes a
 * node aside to free a lane. Default 300. `0` turns the phase off.
 */
flatten_room?: number
/**
 * How much wider, in percent, the drawing may get to draw its heaviest source-to-sink path
 * as one straight line, but at least the widest node on the path. Default 15. `0` turns the
 * pass off.
 */
main_path_room?: number
/**
 * Rounds of channel pull-in, which moves a long edge's waypoints past a real node standing
 * between them and their endpoints' line when crossings allow. Default 0 (off), 3 in
 * [`LayoutOptions::process_map`].
 */
pullin_rounds?: number
/**
 * Rounds of the walk over the simplex's optimal face that re-places each long edge, heaviest
 * first, on the fewest lanes possible at the same cost. Default 2. `0` switches it off.
 * Brandes-Kopf ignores it.
 */
simplex_face_rounds?: number
/**
 * Auxiliary-graph size (layered nodes plus arcs) above which [`Placement::NetworkSimplex`]
 * falls back to Brandes-Kopf. Default 10000.
 */
simplex_max_nodes?: number
/**
 * Simplex iterations before [`Placement::NetworkSimplex`] stops with its best placement so
 * far. Every iteration is feasible, so a capped solve is still a valid drawing. Default
 * 50000.
 */
simplex_max_pivots?: number
/**
 * Rounds of the straightness snap after Brandes-Kopf. Default 8. The network simplex
 * ignores it.
 */
snap_rounds?: number
}
/**
 * Label placement's candidates and rounds.
 */

export interface LabelTuning {
/**
 * Fractions along its own polyline at which a label is tried, besides the midpoint of the
 * longest segment. Ties go to the earlier fraction. Default `[0.5, 0.32, 0.68, 0.18, 0.82]`.
 * 
 * @minItems 5
 * @maxItems 5
 */
fractions?: [number, number, number, number, number]
/**
 * Rounds of placement. Round one ignores other labels, and each further round re-places
 * every label against the others. Default 2. `0` places nothing.
 */
rounds?: number
/**
 * How far off its line a label may be pushed, as multiples of the distance that just clears
 * the line (half the label's extent across the line, plus the stroke, plus
 * [`LabelOptions::clearance`]). Both sides are tried, nearest first. Default `[1, 2, 4, 8]`.
 * 
 * @minItems 4
 * @maxItems 4
 */
side_steps?: [number, number, number, number]
}
/**
 * Crossing-minimisation and lane effort.
 */

export interface OrderTuning {
/**
 * Rounds of the side-balancing pass, which mirrors branches off the main path to whichever
 * side evens out the layers, where that costs no crossing. Default 4. `0` disables it.
 */
balance_rounds?: number
/**
 * Longest chain the chain-lane pass still works on above the size threshold. Default 12.
 */
chain_lane_max_span?: number
/**
 * How many positions the chain-lane pass may move one waypoint in one go. A walk is kept
 * whole if it opens the lane, else undone. Default 5.
 */
chain_lane_max_steps?: number
/**
 * Rounds of the chain-lane pass, which moves a long edge's waypoints past their neighbours
 * where that costs no crossing and lets the edge run on one lane. Default 3. `0` disables the
 * pass.
 */
chain_lane_rounds?: number
/**
 * On a graph with more routing waypoints than this, the chain-lane pass skips chains longer
 * than [`OrderTuning::chain_lane_max_span`]. Default 2000.
 */
chain_lane_size_threshold?: number
/**
 * Layers with 2 to this many nodes are ordered by trying every permutation. Default 5.
 */
exhaustive_layer_max?: number
/**
 * Crossings the lane pass may add on top of [`OrderOptions::group_lane_budget_percent`].
 * Default 0. A nearly planar drawing has no crossings to take a percentage of, so this
 * floor is what lets it get lanes.
 */
group_lane_budget_floor?: number
/**
 * Rounds of adjacent band swaps looking for a band order with fewer crossings. Default 2.
 */
group_lane_order_rounds?: number
/**
 * Rounds of band-preserving adjacent swaps that win back crossings the banding cost.
 * Default 3.
 */
group_lane_repair_rounds?: number
/**
 * Barycentre sweeps over the banded order, each re-sorting every layer within its bands.
 * Default 4.
 */
group_lane_sweeps?: number
/**
 * Relaxation iterations that spread lane values from grouped to ungrouped nodes.
 * Default 64.
 */
group_relax_iters?: number
/**
 * Re-sort rounds of the group lane pass. Default 8.
 */
group_sort_rounds?: number
/**
 * Longest run of a layer one kick may reverse. Each kick picks a length from 2 up to this.
 * Default 8.
 */
kick_max_span?: number
/**
 * Consecutive rejected kicks per layer after which that layer leaves the kick pool. An
 * accepted kick resets its layer and both neighbours. Default 64. `0` is read as `1`.
 */
kick_patience?: number
/**
 * Upper bound on kicks the iterated local search tries on the winning order. A kick reverses
 * a short run of one layer, re-sifts, and is kept only if strictly better. Usually
 * [`OrderTuning::kick_patience`] stops the pass first. Default 30000. `0` disables it.
 */
kick_rounds?: number
/**
 * Ordering restarts. Default 9. The first three are structural (a DFS seed, its mirror, and
 * a DFS from the last layer), the rest deterministic shuffles of the first.
 */
seeds?: number
/**
 * Work ceiling for sifting one layer, in arc pairs (about `e^2` for `e` arcs on its two
 * sides). A heavier layer is left to the sweeps. Default 160000.
 */
sifting_max_work?: number
/**
 * Layers wider than this get the sifting pass. Default 2. The kicks only visit layers that
 * sift, so raising it also removes layers from the local search.
 */
sifting_min_layer?: number
/**
 * Upper bound on sifting rounds over the layer stack. Default 8. A round sifts every layer
 * still moving and wakes the neighbours of those that moved. It stops early when a round
 * moves nothing.
 */
sifting_rounds?: number
/**
 * Arc count up to which sifting also runs inside each restart's sweeps, instead of only on
 * the winning order. It multiplies sifting cost by the restart count. Default 20000.
 */
sifting_sweep_max_arcs?: number
/**
 * Consecutive non-improving sweeps after which a restart gives up. Default 2. `0` is read as
 * `1`.
 */
sweep_stall?: number
/**
 * Upper bound on forward and backward sweeps per restart. Default 8. A restart stops early
 * after [`OrderTuning::sweep_stall`] sweeps without improvement.
 */
sweeps?: number
}
/**
 * The router's repair passes.
 */

export interface RoutingTuning {
/**
 * How far past the inner channel's turn an outer channel is carried when two nested
 * long-edge channels would otherwise cross at their shared target. Default 12.
 */
bundle_nest_gap?: number
/**
 * Minimum clearance between a diagonal segment and a node box. A closer segment takes a
 * corner detour, since a graze reads as badly as a hit. Default 8.
 */
diagonal_clear?: number
/**
 * How far outside a node box a diagonal's corner detour is placed. Default 12.
 */
diagonal_detour_margin?: number
/**
 * Largest port jog that is straightened onto the edge's main track. Default 6.
 */
endpoint_snap?: number
/**
 * Shortest segment that counts as a main track. Default 25.
 */
endpoint_snap_min_track?: number
/**
 * Rounds of the repair that separates two edges' runs drawn on one line along the layer
 * axis, where that adds no box hit or crossing. Default 8. `0` disables it.
 */
overlap_repair_rounds?: number
/**
 * How far that repair moves a run or a port, in one or two steps. Default 8. `0.0`
 * disables the repair.
 */
overlap_repair_step?: number
/**
 * Minimum distance between two ports on adjacent borders of one node, the corner case
 * `port_gap` does not cover. Default 10.
 */
port_relax_clear?: number
/**
 * Iterations of that nudge per node. Default 48.
 */
port_relax_rounds?: number
/**
 * Step of the greedy nudge that enforces `port_relax_clear`. Default 3.
 */
port_relax_step?: number
/**
 * Tallest step (run, perpendicular jog, run) merged away after routing by moving one run onto
 * the other's line. Default `1.0e6` (no cap), `0.0` disables the pass.
 * 
 * A move is taken only if it hits no node box, keeps ports [`Spacing::port_gap`] apart, and
 * adds no crossing or overlap.
 */
step_flatten?: number
}
/**
 * When and how far a drawing is wrapped.
 */

export interface WrapTuning {
/**
 * Most edges one cut may carry to the next row. Default 4.
 */
max_cut_edges?: number
/**
 * Most rows a drawing is wrapped into. Default 4.
 */
max_rows?: number
/**
 * Scale factor by which the drawing must grow in the viewport for a wrap to be taken.
 * Default 1.2. Every edge across a cut gets a U-turn, which a small gain does not pay for.
 */
min_gain?: number
}
/**
 * Wrapping a long drawing into rows. Off unless a viewport shape is given.
 */

export interface WrapOptions {
/**
 * Width over height of the viewport the drawing is shown in. Default `0`, never wrap.
 */
viewport_aspect?: number
}

export type GroupId = number
/**
 * Index of an edge in [`Graph::edges`].
 */

export type EdgeId = number

/**
 * One laid-out drawing.
 */

export interface Rect {
max: Point
min: Point1
}
/**
 * A point in output (drawing) space, in px.
 */

export interface Point {
/**
 * Horizontal coordinate, growing to the right.
 */
x: number
/**
 * Vertical coordinate, growing downwards (SVG convention).
 */
y: number
}
/**
 * A point in output (drawing) space, in px.
 */

export interface Point1 {
/**
 * Horizontal coordinate, growing to the right.
 */
x: number
/**
 * Vertical coordinate, growing downwards (SVG convention).
 */
y: number
}
/**
 * How one edge was drawn.
 */

export interface EdgeRoute {
/**
 * What kind of route this is.
 */
kind: ("direct" | {
chained: {
/**
 * How many layer gaps it crosses (always `> 1`).
 */
spans: number
}
} | "selfloop" | {
bundled: {
/**
 * Index of this edge's lane within its bundle, in edge order.
 */
lane: number
}
} | "unrouted")
/**
 * Where to centre this edge's label, when [`crate::Edge::label_size`] is set.
 */
label_anchor?: (Point2 | null)
/**
 * Border-to-border polyline, source first. At least two points for a routed edge, four for
 * a [`RouteKind::SelfLoop`] and none for [`RouteKind::Unrouted`].
 */
points: Point2[]
/**
 * Where the polyline leaves the source node, or `None` when there is no polyline.
 */
source_port?: (PortInfo | null)
/**
 * Where the polyline enters the target node, or `None` when there is no polyline.
 */
target_port?: (PortInfo | null)
}
/**
 * A point in output (drawing) space, in px.
 */

export interface Point2 {
/**
 * Horizontal coordinate, growing to the right.
 */
x: number
/**
 * Vertical coordinate, growing downwards (SVG convention).
 */
y: number
}
/**
 * How an edge attaches to one of its nodes.
 */

export interface PortInfo {
/**
 * Signed distance in px along the border from its middle to [`PortInfo::point`]. Positive
 * is down on the left and right borders and right on the top and bottom borders.
 */
offset: number
point: Point3
/**
 * Which border that is, in output space. For an end placed by a port hint
 * ([`crate::Edge::source_port`] / [`crate::Edge::target_port`]), the hinted border.
 */
side: ("right" | "left" | "top" | "bottom")
}
/**
 * A point in output (drawing) space, in px.
 */

export interface Point3 {
/**
 * Horizontal coordinate, growing to the right.
 */
x: number
/**
 * Vertical coordinate, growing downwards (SVG convention).
 */
y: number
}
/**
 * One swimlane: a strip across the whole drawing that holds one group's nodes.
 */

export interface Lane {
/**
 * The group the lane holds, or `None` for the lane of nodes without a group.
 */
group?: (GroupId | null)
rect: Rect1
}
/**
 * The lane's rectangle. Adjacent lanes share their border, halfway across the gap between
 * their nodes, and every lane spans the drawing's full extent along the layer axis.
 */

export interface Rect1 {
max: Point
min: Point1
}
/**
 * Where one node ended up.
 */

export interface Placement {
center: Point4
/**
 * Position within the layer. Routing waypoints count too, so two nodes with a long edge's
 * track between them are two apart.
 */
order: number
/**
 * Layer index. `None` for an edgeless node packed into the grid below the layered drawing.
 */
rank?: (number | null)
size: Size
}
/**
 * A point in output (drawing) space, in px.
 */

export interface Point4 {
/**
 * Horizontal coordinate, growing to the right.
 */
x: number
/**
 * Vertical coordinate, growing downwards (SVG convention).
 */
y: number
}
/**
 * The node's size, echoed from the input so a renderer needs only the layout.
 */

export interface Size {
/**
 * Extent along `y`.
 */
height: number
/**
 * Extent along `x`.
 */
width: number
}
/**
 * Counters about the run.
 */

export interface LayoutStats {
/**
 * Routing waypoints (dummy nodes) the long edges were cut into.
 */
dummy_count: number
}

export type DfgEdgeRef = ({
/**
 * How often the relation was observed.
 */
count: number
/**
 * Source activity.
 */
from: string
kind: "follows"
/**
 * Target activity, equal to `from` for a self-loop.
 */
to: string
} | {
/**
 * The activity.
 */
activity: string
/**
 * How many traces begin with it.
 */
count: number
kind: "start"
} | {
/**
 * The activity.
 */
activity: string
/**
 * How many traces end with it.
 */
count: number
kind: "end"
})
/**
 * A node of a [`DirectlyFollowsGraph`] drawing, e.g., `{"kind": "activity", "name": "pay"}`.
 */

export type PortHint = ({
side: Side
} | {
offset: {
/**
 * One border of a node's bounding box.
 * 
 * In [`crate::layout::PortInfo`] sides are in output space, so `Top` is the smaller-`y` border
 * whatever the [`crate::Direction`].
 */
side: ("right" | "left" | "top" | "bottom")
/**
 * Position along the border in `-1..=1`, as a share of its half-extent. `0` is the
 * middle, `-1` the left end of a top or bottom border and the top end of a side border.
 * Values near the corners are pulled in to the router's port limit.
 */
t: number
}
})
/**
 * One border of a node's bounding box.
 * 
 * In [`crate::layout::PortInfo`] sides are in output space, so `Top` is the smaller-`y` border
 * whatever the [`crate::Direction`].
 */

export type Side = ("right" | "left" | "top" | "bottom")
/**
 * Index of a node in [`Graph::nodes`].
 */

export type NodeId = number
/**
 * How readily an edge end may attach to a perpendicular border (e.g., top or bottom in a
 * left-to-right drawing) instead of the border facing along the flow.
 * 
 * The router moves an end to a perpendicular border to save a bend, only when that adds no
 * crossing in the layer gap before the node. Set per drawing in [`crate::Routing::port_sides`]
 * and per node in [`Node::port_sides`]. Under [`crate::RoutingStyle::Diagonal`],
 * `FacingPreferred` behaves like `Any`, and ellipse ports are radial and follow neither.
 */

export type PortSides = ("any" | "facing_only" | "facing_preferred" | "long_edges_any")

/**
 * The layout request of a model, with the model element behind each of its nodes and edges:
 * `layout.nodes[i]` of its layout is where `nodes[i]` went.
 */

export interface LayoutRequest {
graph?: Graph
options?: LayoutOptions
/**
 * Which preset the options start from.
 */
preset?: ("layered" | "process_map" | "hub_and_spoke" | "hub_and_spoke_flow")
}
/**
 * The graph to lay out. Nodes and edges are addressed by index, and a `source == target`
 * edge is a self-loop.
 */

export interface Graph {
/**
 * Edges, in [`EdgeId`] order, which is also their order in a [`crate::Layout`].
 */
edges?: Edge[]
/**
 * Nodes, in [`NodeId`] order.
 */
nodes?: Node[]
}
/**
 * One directed edge of the input graph.
 * 
 * `source == target` is a self-loop, drawn as a [`crate::layout::RouteKind::SelfLoop`] bump on
 * one border ([`crate::SelfLoopOptions`]).
 */

export interface Edge {
/**
 * Group of the edge (e.g., an object type). Used only as a bundling and lane tiebreak.
 */
group?: (GroupId | null)
/**
 * Box to reserve for a mid-edge label. Its centre comes back as
 * [`crate::layout::EdgeRoute::label_anchor`].
 */
label_size?: (Size | null)
/**
 * Lay this edge out as if it ran `target -> source`, but draw it `source -> target`.
 * 
 * The target gets the lower rank, the route still runs source to target, and the edge is
 * listed in [`crate::Layout::reversed`]. Use it for edges that point backwards, e.g., a retry.
 * 
 * ```
 * use graphlay::{layout, Edge, GraphBuilder, LayoutOptions, Size};
 * 
 * let mut b = GraphBuilder::new();
 * let refund = b.add_box(Size::new(100.0, 40.0));
 * let order = b.add_box(Size::new(100.0, 40.0));
 * // An arrow from refund to order, drawn as a step back.
 * let cancels = b.add_edge(Edge { reverse_for_ranking: true, ..Edge::new(refund, order) });
 * let l = layout(&b.build(), &LayoutOptions::layered_default())?;
 * 
 * assert!(l.nodes[order.index()].center.x < l.nodes[refund.index()].center.x);
 * assert_eq!(l.reversed, vec![cancels]);
 * // The polyline still starts on refund's left border.
 * let start = l.edges[0].points[0];
 * assert!((start.x - (l.nodes[refund.index()].center.x - 50.0)).abs() < 0.5);
 * # Ok::<(), graphlay::LayoutError>(())
 * ```
 */
reverse_for_ranking?: boolean
/**
 * Where the edge starts.
 */
source?: number
/**
 * Where the edge attaches to `source` (see [`PortHint`]), even if ranking reversed it.
 */
source_port?: (PortHint | null)
/**
 * Where the edge ends. Equal to `source` for a self-loop.
 */
target?: number
/**
 * Where the edge attaches to `target` (see [`PortHint`]), even if ranking reversed it.
 */
target_port?: (PortHint | null)
/**
 * Stroke width in px, default 2. Used only for port separation.
 */
thickness?: number
/**
 * Layout importance, finite and `> 0`, default 1. Heavier edges are drawn shorter and
 * straighter.
 */
weight?: number
}
/**
 * The full extent of an axis-aligned box, in px.
 */

export interface Node {
/**
 * Lane group, e.g., an object type or a swimlane.
 * 
 * Nodes sharing a group are drawn in a lane, a band of the cross axis. Lanes cost crossings,
 * so [`crate::OrderOptions`] budgets them. With fewer than two distinct groups there are no
 * lanes.
 */
group?: (GroupId | null)
/**
 * A stable identity for the node, such as an activity name.
 * 
 * When every node has a unique key, ties are broken by key and the drawing does not depend
 * on input order. Otherwise ties go by input position.
 */
key?: (string | null)
/**
 * Sort key within a group's lane. In each layer, keyed members of a lane are sorted among
 * the positions they already hold, and unkeyed members stay put.
 */
lane_key?: (number | null)
margin?: Margins
/**
 * The compound this node is drawn inside, if any. Parents must not form a cycle.
 * [`crate::reroute`] and [`crate::tree::layout`] reject graphs that use it.
 * 
 * A compound's box is its children's drawing plus [`crate::Spacing::compound_padding`] and
 * [`crate::Spacing::compound_header`], and at least its own [`Node::size`]. Its
 * [`crate::Placement`] carries that size.
 * 
 * ```
 * use graphlay::{layout, GraphBuilder, LayoutOptions, Node, Rect, Size};
 * 
 * let mut b = GraphBuilder::new();
 * let order = b.add_box(Size::new(80.0, 40.0));
 * let billing = b.add_box(Size::new(1.0, 1.0)); // the compound, sized by its children
 * let inside = Node { size: Size::new(80.0, 40.0), parent: Some(billing), ..Node::default() };
 * let invoice = b.add_node(inside.clone());
 * let pay = b.add_node(inside);
 * b.connect(order, invoice); // crosses billing's border
 * b.connect(invoice, pay);
 * let l = layout(&b.build(), &LayoutOptions::layered_default())?;
 * 
 * let boxed = |i: usize| Rect::from_center(l.nodes[i].center, l.nodes[i].size);
 * let outer = boxed(billing.index());
 * assert!(outer.width() > 2.0 * 80.0);
 * for child in [invoice, pay] {
 *     let inner = boxed(child.index());
 *     assert!(inner.min.x >= outer.min.x && inner.max.x <= outer.max.x);
 *     assert!(inner.min.y >= outer.min.y && inner.max.y <= outer.max.y);
 * }
 * # Ok::<(), graphlay::LayoutError>(())
 * ```
 */
parent?: (NodeId | null)
/**
 * Hold [`Node::position`] exactly on both axes, e.g., for a just-dragged node. Other nodes
 * make room. No effect without a position.
 */
pinned?: boolean
/**
 * Which borders an edge end may attach to on this node. `None` inherits
 * [`crate::Routing::port_sides`].
 */
port_sides?: (PortSides | null)
/**
 * Warm-start centre in output space. If any node has one, cross-axis placement follows the
 * seeds, which keeps a relayout stable, and [`crate::SeedMode`] says whether layers and order
 * are kept too. Required on every node by [`crate::reroute`]. Ignored in a graph with
 * compounds ([`Node::parent`]).
 */
position?: (Point | null)
/**
 * Where the node may land on the layer axis.
 */
rank?: ("free" | "first" | "last" | {
fixed: number
})
/**
 * Border shape. The box in [`Node::size`] is the bounding box either way.
 */
shape?: ("box" | "ellipse")
size?: Size1
}
/**
 * Extra clearance outside the node's border, for caller-drawn content.
 */

export interface Margins {
/**
 * Towards the previous layer.
 */
along_neg?: number
/**
 * Towards the next layer.
 */
along_pos?: number
/**
 * Towards the negative order side (screen up in `LeftRight`, screen left in `TopBottom`).
 */
cross_neg?: number
/**
 * Towards the positive order side (screen down in `LeftRight`, screen right in `TopBottom`).
 */
cross_pos?: number
}
/**
 * A point in output (drawing) space, in px.
 */

export interface Size1 {
/**
 * Extent along `y`.
 */
height: number
/**
 * Extent along `x`.
 */
width: number
}
/**
 * Fields of the preset to change, as a partial [`LayoutOptions`] object, deep-merged.
 */

export interface BaseStyle {
/**
 * Page background. `None` leaves the SVG transparent.
 */
background?: (string | null)
/**
 * Node border width in px.
 */
border_width?: number
/**
 * Corner radius of a box-shaped node.
 */
corner_radius?: number
/**
 * Default edge (and arrowhead) color.
 */
edge?: string
/**
 * Edge label size in px.
 */
edge_label_size?: number
/**
 * Node label size in px.
 */
label_size?: number
/**
 * Default node border color.
 */
node_border?: string
/**
 * Default node fill.
 */
node_fill?: string
/**
 * Space kept around the drawing's bounding box, in px.
 */
padding?: number
/**
 * Default label color.
 */
text?: string
}

export interface ElementStyle {
/**
 * Dash pattern of an edge's line or a node's border, as an SVG `stroke-dasharray`, e.g.,
 * `"4 3"`. An empty string draws a solid line.
 */
dash?: (string | null)
/**
 * One more line of text, under a node's label or under an edge's labels.
 */
extra_label?: (string | null)
/**
 * Fill of a node. Ignored on an edge.
 */
fill?: (string | null)
/**
 * Opacity of the whole element, e.g., `0.35` to dim it.
 */
opacity?: (number | null)
/**
 * Border color of a node, or line color of an edge and its markers.
 */
stroke?: (string | null)
/**
 * Border width of a node, or line width of an edge, in px.
 */
stroke_width?: (number | null)
}

export type Decoration = ({
/**
 * Where along the edge.
 */
at: (number | Point | {
/**
 * A fraction (0..1) of the edge's length.
 */
fraction: number
/**
 * Distance along the line from there.
 */
offset: number
})
attrs?: Attrs3
/**
 * Fill colour. Falls back to the theme's arc colour.
 */
fill?: (string | null)
kind: "dot"
/**
 * Circle radius.
 */
radius: number
/**
 * Outline. `None` draws none.
 */
stroke?: (Stroke | null)
} | {
/**
 * Where along the edge. The bar is perpendicular to the path's direction there.
 */
at: (number | Point | {
/**
 * A fraction (0..1) of the edge's length.
 */
fraction: number
/**
 * Distance along the line from there.
 */
offset: number
})
attrs?: Attrs4
kind: "tick"
/**
 * Length of the bar, centred on the anchor.
 */
length: number
/**
 * Degrees the bar is turned from the perpendicular, towards the direction of travel at
 * its right-hand end. `0` crosses the path at a right angle.
 */
slant?: number
stroke: Stroke1
} | {
/**
 * Where along the edge.
 */
at: (number | Point | {
/**
 * A fraction (0..1) of the edge's length.
 */
fraction: number
/**
 * Distance along the line from there.
 */
offset: number
})
attrs?: Attrs5
/**
 * Tint, set as `color` on the `<use>`. `None` inherits.
 */
color?: (string | null)
kind: "glyph"
size: SceneSize
/**
 * The symbol's [`SymbolDef::id`].
 */
symbol: string
} | {
attrs?: Attrs6
/**
 * Radius its interior joins are rounded with. `0` draws straight segments.
 */
corner_radius?: number
kind: "band"
/**
 * The band's own polyline, in scene coordinates. Fewer than two points draws nothing.
 */
points: Point3[]
stroke: Stroke2
})
/**
 * What is drawn inside a node, in list order, over its fill and border.
 */

export type NodeContent = (TextRun1 | GlyphRow | {
kind: "rings"
/**
 * The rings.
 */
rings: Ring[]
} | {
at: Point5
attrs?: Attrs11
/**
 * Tint, set as `color` on the `<use>` so `currentColor` in the symbol picks it up.
 * `None` inherits.
 */
color?: (string | null)
kind: "use"
size: SceneSize2
/**
 * The symbol's [`SymbolDef::id`].
 */
symbol: string
} | {
attrs?: Attrs12
/**
 * Fill colour. `None` leaves the inside unpainted.
 */
fill?: (string | null)
kind: "polygon"
/**
 * The corners, relative to the node centre.
 */
points: Point3[]
/**
 * Outline. `None` draws none.
 */
stroke?: (Stroke | null)
} | RawSvg1)

/**
 * One complete drawing.
 */

export interface Attrs {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * Raw SVG the caller vouches for, emitted verbatim exactly once.
 * 
 * `bounds` is mandatory because the renderer cannot parse the markup. It is the only way the
 * fragment takes part in [`Scene::bounds`].
 */

export interface RawSvg {
attrs?: Attrs1
bounds: SceneRect
/**
 * SVG markup, emitted unescaped. The caller is responsible for it being well-formed and safe.
 */
markup: string
}
/**
 * When non-empty, the markup is wrapped in a `<g>` carrying these attributes.
 */

export interface Attrs1 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * The area the markup draws over, in scene coordinates, for [`Scene::bounds`].
 */

export interface SceneRect {
/**
 * Height.
 */
h: number
/**
 * Width.
 */
w: number
/**
 * Left edge.
 */
x: number
/**
 * Top edge.
 */
y: number
}
/**
 * One edge: an already-routed polyline plus its styling, markers, labels and decorations.
 */

export interface SceneEdge {
attrs?: Attrs2
/**
 * Radius the interior joins are rounded with. 0 draws straight segments.
 */
corner_radius?: number
/**
 * Dots, ticks, glyphs and bands along the edge. See [`Decoration`] for the paint order.
 */
decorations?: Decoration[]
/**
 * Radius of the semicircle a horizontal run of this edge draws where it crosses another
 * edge's vertical run. 0 draws crossings flat. Only crossings well inside both runs hop, so
 * a T junction or a crossing near a corner stays flat.
 */
hop_radius?: number
/**
 * Text labels, drawn over the path and its decorations.
 */
labels?: EdgeLabel[]
/**
 * Marker at the last point, with the same pull-back.
 */
marker_end?: ({
kind: "none"
} | {
/**
 * Marker fill. Falls back to the edge's own stroke colour.
 */
color?: (string | null)
kind: "builtin"
/**
 * Which marker.
 */
marker: ("arrow" | "arrow_centered" | "ball" | "bar" | "arrow_ball" | "arrow_bar" | "ball_arrow" | "ball_bar_arrow")
/**
 * Side of the marker's 12-unit box in scene units. `None` scales with the stroke width.
 */
size?: (number | null)
} | {
/**
 * The [`MarkerDef::id`].
 */
id: string
kind: "custom"
})
/**
 * Marker at the first point. The drawn path is pulled back by the marker's tip gap so the
 * tip lands on the endpoint. See [`MarkerDef::tip_gap`]. Builtin markers compute their own.
 */
marker_start?: ({
kind: "none"
} | {
/**
 * Marker fill. Falls back to the edge's own stroke colour.
 */
color?: (string | null)
kind: "builtin"
/**
 * Which marker.
 */
marker: ("arrow" | "arrow_centered" | "ball" | "bar" | "arrow_ball" | "arrow_bar" | "ball_arrow" | "ball_bar_arrow")
/**
 * Side of the marker's 12-unit box in scene units. `None` scales with the stroke width.
 */
size?: (number | null)
} | {
/**
 * The [`MarkerDef::id`].
 */
id: string
kind: "custom"
})
/**
 * The polyline in scene coordinates, source first. Fewer than two points draws nothing.
 */
points?: Point3[]
/**
 * Ramer-Douglas-Peucker tolerance applied to the *drawn* path only (0 = draw as given).
 * Labels and decorations still anchor on the points as passed in.
 */
simplify?: number
/**
 * Draw the polyline as one B-spline through its corners (d3's `curveBasis`), straight for
 * the last few pixels at each end so markers point along the route. Where the curve would
 * cut a node the polyline clears, `corner_radius` applies instead. Ignores `hop_radius`.
 */
smooth?: boolean
stroke?: Stroke3
}
/**
 * When non-empty, the edge is wrapped in a `<g>` carrying these attributes.
 */

export interface Attrs2 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * An explicit point in scene coordinates.
 */

export interface Attrs3 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * A stroke: what to paint with, how wide, dashed how, capped how.
 */

export interface Stroke {
/**
 * SVG `stroke-dasharray`, e.g., `"4 2"`. `None` draws a solid line.
 */
dash?: (string | null)
/**
 * How the open ends of the stroke are drawn.
 */
linecap?: ("butt" | "round" | "square")
/**
 * `stroke-opacity` in `0..=1`. `None` leaves it out (fully opaque).
 */
opacity?: (number | null)
/**
 * What the stroke is painted with. Defaults to `currentColor`.
 */
paint?: (string | Gradient)
/**
 * Stroke width in scene units. Defaults to `1`.
 */
width?: number
}
/**
 * The renderer emits one `<linearGradient>` per distinct gradient and references it.
 */

export interface Gradient {
from: Point1
/**
 * The colour stops, in offset order.
 */
stops: GradientStop[]
to: Point2
}
/**
 * Where offset `0` lies.
 */

export interface GradientStop {
/**
 * The colour at that point.
 */
color: string
/**
 * Fraction (0..1) along the gradient axis.
 */
offset: number
}
/**
 * Where offset `1` lies.
 */

export interface Attrs4 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * A stroke: what to paint with, how wide, dashed how, capped how.
 */

export interface Stroke1 {
/**
 * SVG `stroke-dasharray`, e.g., `"4 2"`. `None` draws a solid line.
 */
dash?: (string | null)
/**
 * How the open ends of the stroke are drawn.
 */
linecap?: ("butt" | "round" | "square")
/**
 * `stroke-opacity` in `0..=1`. `None` leaves it out (fully opaque).
 */
opacity?: (number | null)
/**
 * What the stroke is painted with. Defaults to `currentColor`.
 */
paint?: (string | Gradient)
/**
 * Stroke width in scene units. Defaults to `1`.
 */
width?: number
}
/**
 * Attributes on the `<use>`.
 */

export interface Attrs5 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * Size of the box the symbol is drawn in. The symbol is not rotated with the path.
 */

export interface SceneSize {
/**
 * Height, in scene units.
 */
h: number
/**
 * Width, in scene units.
 */
w: number
}
/**
 * Attributes on the band's `<path>`.
 */

export interface Attrs6 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * A point in output (drawing) space, in px.
 */

export interface Stroke2 {
/**
 * SVG `stroke-dasharray`, e.g., `"4 2"`. `None` draws a solid line.
 */
dash?: (string | null)
/**
 * How the open ends of the stroke are drawn.
 */
linecap?: ("butt" | "round" | "square")
/**
 * `stroke-opacity` in `0..=1`. `None` leaves it out (fully opaque).
 */
opacity?: (number | null)
/**
 * What the stroke is painted with. Defaults to `currentColor`.
 */
paint?: (string | Gradient)
/**
 * Stroke width in scene units. Defaults to `1`.
 */
width?: number
}
/**
 * A text label riding on an edge.
 */

export interface EdgeLabel {
/**
 * Where along the edge the label is anchored. Defaults to the middle of the polyline.
 */
at?: (number | Point | {
/**
 * A fraction (0..1) of the edge's length.
 */
fraction: number
/**
 * Distance along the line from there.
 */
offset: number
})
attrs?: Attrs7
/**
 * A background chip. For a glyph-hugging outline instead, set [`TextRun::halo`].
 */
chip?: (Chip | null)
text?: TextRun
}
/**
 * When non-empty, the chip and text are wrapped in a `<g>` carrying these attributes.
 */

export interface Attrs7 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * A filled box drawn behind an edge label.
 */

export interface Chip {
/**
 * Corner radius of the chip.
 */
corner_radius?: number
/**
 * Fill colour. Defaults to white.
 */
fill?: string
/**
 * Space between the measured text box and the chip's border, on every side.
 */
padding?: number
/**
 * Border stroke. `None` draws no border.
 */
stroke?: (Stroke | null)
}
/**
 * The text, anchored at [`EdgeLabel::at`] and then offset by its own `dx`/`dy`.
 */

export interface TextRun {
/**
 * Horizontal alignment around the anchor. Defaults to [`TextAnchor::Middle`].
 */
anchor?: ("start" | "middle" | "end")
attrs?: Attrs8
/**
 * Vertical alignment around the anchor. Defaults to [`Baseline::Central`].
 */
baseline?: ("alphabetic" | "central")
/**
 * Fill colour. Falls back to the theme's text colour.
 */
color?: (string | null)
/**
 * Horizontal offset from the anchor the run belongs to (a node's centre, an edge's label
 * anchor, a panel's origin).
 */
dx?: number
/**
 * Vertical offset from that same anchor.
 */
dy?: number
/**
 * Font family. Falls back to the scene's [`Scene::font`].
 */
family?: (string | null)
/**
 * A background-coloured outline under the glyphs. `None` draws the glyphs bare.
 */
halo?: (Halo | null)
/**
 * Font size in scene units. `None` takes the scene's [`Scene::font`] size.
 */
size?: (number | null)
/**
 * When non-empty, these are drawn one after another in place of [`TextRun::text`], on one
 * line. They are measured as their joined text in the run's font, and `wrap` is ignored.
 */
spans?: TextSpan[]
/**
 * The text, escaped on output.
 */
text?: string
/**
 * CSS numeric font weight. `None` takes the scene's [`Scene::font`] weight.
 */
weight?: (number | null)
/**
 * Word wrapping. `None` draws [`TextRun::text`] on one line as given. Wrapped lines are
 * stacked [`TextWrap::line_height`] apart and centred as a block on the anchor.
 */
wrap?: (TextWrap | null)
}
/**
 * Attributes on each emitted `<text>` element.
 */

export interface Attrs8 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * A background-coloured stroke drawn under the glyphs (`paint-order="stroke"`), so text stays
 * legible over an arc without a hard chip around it.
 */

export interface Halo {
/**
 * Colour of the halo, usually the background the text sits on.
 */
color: string
/**
 * Stroke width of the halo. It reaches half of this beyond each glyph's outline.
 */
width: number
}
/**
 * Part of a [`TextRun`] with its own colour or weight, drawn as a `<tspan>`.
 */

export interface TextSpan {
/**
 * Fill colour. `None` takes the run's.
 */
color?: (string | null)
/**
 * The text, escaped on output.
 */
text?: string
/**
 * CSS numeric font weight. `None` takes the run's.
 */
weight?: (number | null)
}
/**
 * Opt-in word wrapping. The renderer asks the [`crate::svg::TextMeasurer`] where to split.
 */

export interface TextWrap {
/**
 * Baseline-to-baseline distance between wrapped lines.
 */
line_height: number
/**
 * Most lines the text is split into. The last one is ellipsised when the text does not fit.
 * `0` draws nothing.
 */
max_lines: number
/**
 * Widest a line may be, in scene units, as the measurer reports it.
 */
max_width: number
}
/**
 * A stroke: what to paint with, how wide, dashed how, capped how.
 */

export interface Stroke3 {
/**
 * SVG `stroke-dasharray`, e.g., `"4 2"`. `None` draws a solid line.
 */
dash?: (string | null)
/**
 * How the open ends of the stroke are drawn.
 */
linecap?: ("butt" | "round" | "square")
/**
 * `stroke-opacity` in `0..=1`. `None` leaves it out (fully opaque).
 */
opacity?: (number | null)
/**
 * What the stroke is painted with. Defaults to `currentColor`.
 */
paint?: (string | Gradient)
/**
 * Stroke width in scene units. Defaults to `1`.
 */
width?: number
}
/**
 * The default font of every text run. Its family is set on the root `<svg>`, and a run that
 * names no family, size or weight of its own takes this one's. The italic flag applies to
 * every run.
 */

export interface FontSpec {
/**
 * CSS `font-family` list. Defaults to `Inter, system-ui, -apple-system, sans-serif`.
 */
family?: string
/**
 * Italic style, passed to the [`crate::svg::TextMeasurer`] and drawn with
 * `font-style="italic"`.
 */
italic?: boolean
/**
 * Font size in scene units. Defaults to `12.5`.
 */
size?: number
/**
 * CSS numeric font weight (`400` regular, `700` bold). Defaults to `400`.
 */
weight?: number
}
/**
 * A user-defined `<marker>`.
 */

export interface MarkerDef {
attrs?: Attrs9
/**
 * The id [`MarkerRef::Custom`] refers to it by. A reference to an id that no marker has
 * draws no marker.
 */
id?: string
/**
 * Markup in `view_box` coordinates, emitted verbatim inside the `<marker>`.
 */
markup?: string
/**
 * Rotate the marker to follow the path's direction at its end (`orient="auto"`). `false`
 * draws it unrotated. Defaults to `true`.
 */
orient_auto?: boolean
ref_point?: Point4
size?: SceneSize1
/**
 * How far the path end is pulled back so the marker's visible tip lands on the endpoint, in
 * scene units. 0 leaves the path alone.
 */
tip_gap?: number
view_box?: SceneRect1
}
/**
 * Attributes on the `<marker>` element.
 */

export interface Attrs9 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * A point in output (drawing) space, in px.
 */

export interface SceneSize1 {
/**
 * Height, in scene units.
 */
h: number
/**
 * Width, in scene units.
 */
w: number
}
/**
 * The coordinate box the markup is written in. Defaults to `0 0 12 12`.
 */

export interface SceneRect1 {
/**
 * Height.
 */
h: number
/**
 * Width.
 */
w: number
/**
 * Left edge.
 */
x: number
/**
 * Top edge.
 */
y: number
}
/**
 * One node: a shape at a position, plus whatever is drawn inside it.
 */

export interface SceneNode {
attrs?: Attrs10
/**
 * What is drawn inside, in list order, over the fill and border.
 */
content?: NodeContent[]
/**
 * Fill colour. Falls back to the theme's node background.
 */
fill?: (string | null)
rect?: SceneRect2
/**
 * Outline drawn in [`SceneNode::rect`].
 */
shape?: ({
/**
 * Corner radius in scene units. `0` draws sharp corners. Clamped to half the shorter
 * side.
 */
corner_radius: number
kind: "rect"
} | {
kind: "ellipse"
} | {
kind: "circle"
})
/**
 * Border stroke. `None` draws a 1-unit border in the theme's node border colour.
 */
stroke?: (Stroke | null)
}
/**
 * When non-empty, the node is wrapped in a `<g>` carrying these attributes.
 */

export interface Attrs10 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * Text anchored at the node centre.
 */

export interface TextRun1 {
kind: "text"
}
/**
 * A counted-glyph row.
 */

export interface GlyphRow {
kind: "glyphs"
}
/**
 * A concentric ring drawn just inside a node's border. `inset` is the distance from the border
 * to the ring's outer edge. Rings follow the node's own shape.
 */

export interface Ring {
/**
 * Stroke colour.
 */
color: string
/**
 * Distance from the node's border inwards to the ring's outer edge. A ring with no room left
 * inside the node is not drawn.
 */
inset: number
/**
 * Stroke width.
 */
width: number
}
/**
 * A point in output (drawing) space, in px.
 */

export interface Point5 {
/**
 * Horizontal coordinate, growing to the right.
 */
x: number
/**
 * Vertical coordinate, growing downwards (SVG convention).
 */
y: number
}
/**
 * Attributes on the `<use>` element.
 */

export interface Attrs11 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * Size of the symbol's box.
 */

export interface SceneSize2 {
/**
 * Height, in scene units.
 */
h: number
/**
 * Width, in scene units.
 */
w: number
}
/**
 * Attributes on the `<polygon>` element.
 */

export interface Attrs12 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * Caller markup, in scene coordinates (not relative to the node).
 */

export interface RawSvg1 {
kind: "raw"
}
/**
 * The node's box in scene coordinates. The content is anchored at its centre.
 */

export interface SceneRect2 {
/**
 * Height.
 */
h: number
/**
 * Width.
 */
w: number
/**
 * Left edge.
 */
x: number
/**
 * Top edge.
 */
y: number
}
/**
 * A fragment or panel drawn outside the node/edge stack.
 */

export interface Overlay {
attrs?: Attrs13
/**
 * What is drawn.
 */
content: (RawSvg2 | Panel)
/**
 * Whether the overlay is drawn under or over the graph.
 */
z?: ("under" | "over")
}
/**
 * When non-empty, the overlay is wrapped in a `<g>` carrying these attributes.
 */

export interface Attrs13 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * Caller markup.
 */

export interface RawSvg2 {
kind: "raw"
}
/**
 * A legend panel, stacked by the renderer.
 */

export interface Panel {
kind: "panel"
}
/**
 * A reusable fragment, emitted once as `<symbol>` and drawn with `<use>`.
 * 
 * The markup is in the symbol's own `view_box` coordinates. A fragment that should take the
 * colour of the place it is used paints with `currentColor`, since the renderer sets `color` on
 * the `<use>` element.
 */

export interface SymbolDef {
attrs?: Attrs14
/**
 * The id that [`NodeContent::Use`], [`Glyph::Symbol`], [`Separator::symbol`],
 * [`Decoration::Glyph`] and [`Swatch::Symbol`] refer to it by. A scene symbol with the id of
 * a builtin one ([`crate::svg::builtin_symbols`]) replaces it.
 */
id: string
/**
 * SVG markup, emitted unescaped inside the `<symbol>`.
 */
markup: string
view_box: SceneRect3
}
/**
 * Attributes on the `<symbol>` element.
 */

export interface Attrs14 {
/**
 * Class names, joined with spaces into one `class` attribute.
 */
class?: string[]
/**
 * `(name, value)` pairs, each emitted as `data-<name>="<value>"`.
 */
data?: [string, string][]
/**
 * Free-form attributes, escaped but otherwise untouched.
 */
extra?: [string, string][]
/**
 * The element's `id`.
 */
id?: (string | null)
/**
 * Inline CSS, emitted as the `style` attribute.
 */
style?: (string | null)
}
/**
 * The coordinate box the markup is written in. It is scaled to whatever box it is used at.
 */

export interface SceneRect3 {
/**
 * Height.
 */
h: number
/**
 * Width.
 */
w: number
/**
 * Left edge.
 */
x: number
/**
 * Top edge.
 */
y: number
}

export interface Palette {
/**
 * Fallback for edge dots, separators, symbol swatches and a builtin marker on a gradient
 * stroke. Default `#374151`.
 */
arc_color: string
/**
 * Background behind an edge label (its halo or chip), where the label names none. Default
 * `#ffffff`.
 */
arc_label_bg: string
/**
 * Fill of a hollow edge dot. Default `#ffffff`.
 */
export_bg: string
/**
 * Node fill, where a node names none. Default `#ffffff`.
 */
node_bg: string
/**
 * Node border, where a node names no stroke. Default `#1f2937`.
 */
node_border: string
/**
 * Text, token and numeral fill, where a run names no colour. Default `#111827`.
 */
node_text: string
}

export interface Marking {
/**
 * This interface was referenced by `Marking`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 * 
 * This interface was referenced by `Marking1`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 */
[k: string]: number
}
/**
 * The marking the net starts in
 */

export interface Marking1 {
/**
 * This interface was referenced by `Marking`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 * 
 * This interface was referenced by `Marking1`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 */
[k: string]: number
}
/**
 * Place in a [`PetriNet`]
 */

export interface Place {
/**
 * External name (e.g., the PNML `<name>`), not used for identity
 */
name?: (string | null)
}
/**
 * Transition in a [`PetriNet`]
 */

export interface Transition {
/**
 * The places this transition takes tokens from, with the number of tokens
 */
inputs: [PlaceID, number][]
/**
 * Activity label (`None` if this transition is silent)
 */
label: (string | null)
/**
 * External identifier (e.g., the PNML id), not used for identity
 */
name?: (string | null)
/**
 * The places this transition puts tokens into, with the number of tokens
 */
outputs: [PlaceID, number][]
}

export interface InductiveMinerOptions {
kind: "log"
}
/**
 * `IMd` or `IMfd`, which recurse on the directly-follows graph.
 */

export interface InductiveMinerDfgOptions {
kind: "dfg"
}

export interface Leaf {
/**
 * The silent or non-silent activity label [`LeafLabel`]
 */
activity_label: ({
Activity: string
} | "Tau")
}

export interface DirectlyFollowsGraph {
/**
 * Activities
 */
activities: {
[k: string]: number
}
/**
 * Directly-follows relations
 */
directly_follows_relations: [[string, string], number][]
/**
 * End activities, with how many traces end with each
 */
end_activities: {
[k: string]: number
}
/**
 * Start activities, with how many traces start with each
 */
start_activities: {
[k: string]: number
}
}

export interface JsonArc {
/**
 * Name of the place or transition the arc leaves.
 */
source: string
/**
 * Name of the place or transition the arc enters.
 */
target: string
/**
 * Whether the arc moves one object or a whole set of them.
 */
type?: ("normal" | "variable")
/**
 * How many tokens the arc moves.
 */
weight?: number
}
/**
 * A place of one object type.
 */

export interface JsonPlace {
/**
 * Unique among all places and transitions.
 */
name: string
/**
 * The object type whose tokens this place holds.
 */
object_type: string
}
/**
 * A transition, silent if it has no label.
 */

export interface JsonTransition {
/**
 * The activity, or `None` for a silent transition.
 */
label?: (string | null)
/**
 * Unique among all places and transitions. For a labeled transition, the activity itself.
 */
name: string
}

export type TypeRef = ({
Event: string
} | {
Object: string
})

/**
 * A discovery query: source/target types, max schema length, and connection params.
 */

export interface PathConnectionParams {
/**
 * Store only one connection per (source, target) pair.
 */
dedup_targets: boolean
/**
 * Global cap on the number of connections, taken from sources in source order. The
 * path-enumerating scan stops exactly at the cap. The set-based scan (used with
 * `dedup_targets` when no type repeats along the schema) checks it between sources, so a
 * single high-fan-out source can overshoot it.
 */
max_connections?: (number | null)
/**
 * Which target event(s) to keep per source.
 */
selection: ("All" | "First" | "Last" | "Closest")
/**
 * Terminate early once selectivity is provably below this threshold.
 */
selectivity_threshold?: (number | null)
/**
 * Temporal constraint applied along each path.
 */
temporal: ("None" | "Forward" | {
Bounded: number
})
}

export interface ConnectionEquivalenceClass {
/**
 * Number of unique (source, target) connections shared by every schema in the class.
 */
connection_count: number
/**
 * Representative schema (shortest display string in the class).
 */
representative: string
/**
 * All schemas in this class (display strings).
 */
schemas: string[]
}
/**
 * One enumerated schema with its computed stats and equivalence class.
 */

export interface DiscoveredSchema {
/**
 * Index into [`PathSchemaDiscovery::equivalence_classes`].
 */
equivalence_class: number
/**
 * Enumeration index (stable for a given `source`/`target`/`max_length`/`allowed_types`).
 */
index: number
/**
 * Whether the schema has zero connections.
 */
is_dead: boolean
/**
 * Number of steps in the schema.
 */
length: number
/**
 * Whether the connection limit was reached (results may be incomplete).
 */
limit_reached: boolean
/**
 * Human-readable schema string.
 */
schema: string
/**
 * Whether selectivity-based early termination was triggered.
 */
selectivity_pruned: boolean
/**
 * Source type.
 */
source: ({
Event: string
} | {
Object: string
})
stats: SchemaStats
/**
 * Target type.
 */
target: ({
Event: string
} | {
Object: string
})
}
/**
 * Computed metrics and throughput.
 */

export interface SchemaStats {
metrics: SchemaMetrics
/**
 * Event-to-event throughput times, if both endpoints are events.
 */
throughput?: (ThroughputStats | null)
}
/**
 * Schema quality metrics.
 */

export interface SchemaMetrics {
/**
 * Fraction of source-type instances with at least one connection.
 */
coverage: number
/**
 * Inverse average fan-in: `|distinct targets| / support`. High = each target reached by few
 * sources.
 */
exclusivity: number
/**
 * Total number of connections.
 */
path_count: number
/**
 * Fraction of target-type instances reached.
 */
reach: number
/**
 * Inverse average fan-out: `1 / (avg distinct targets per connected source)`. High =
 * discriminating.
 */
selectivity: number
/**
 * Number of distinct source entities with at least one connection.
 */
sources_with_paths: number
/**
 * Number of distinct (source, target) pairs connected.
 */
support: number
/**
 * Total number of source entities of this type.
 */
total_sources: number
}
/**
 * Throughput time statistics (seconds) over event-to-event connections.
 */

export interface AlignmentOptions {
cost_fn: CostFunction
/**
 * Memory in MiB that all alignment searches of one call may hold together (default 6 GiB).
 * `None` means no limit.
 * 
 * Traces are aligned in parallel, so each search gets an even share: the budget divided by
 * `rayon::current_num_threads()`, or by the number of variants if there are fewer. A single
 * search (e.g., [`align_trace`]) gets all of it. A trace that needs more than its share fails with
 * [`SearchError::MemoryLimitReached`], while the other traces are aligned as usual.
 * 
 * This bounds the buffers of the searches. The event log, the model and the alignments come
 * on top, as does memory the allocator keeps, so leave some headroom.
 * 
 * See [`AlignmentOptions::retry_out_of_memory`] for aligning the traces that ran out again.
 */
max_memory_mib?: (number | null)
/**
 * Maximum number of states to visit before aborting (per trace, both search directions
 * together). `None` means no limit.
 * 
 * This bounds runtime. See [`AlignmentOptions::max_memory_mib`] for memory.
 */
max_states?: (number | null)
/**
 * Whether [`align_variants`] aligns every variant that ran out of its memory share again, one
 * at a time with the whole [`AlignmentOptions::max_memory_mib`] (default `false`).
 */
retry_out_of_memory?: boolean
}
/**
 * Cost function for alignment moves
 */

export type TransitionID = number
/**
 * One step of a path through the model: an activity, or a transition when
 * [`SilentTransitions::AsActivities`] is used
 */

export type PathStep = ({
Activity: string
} | {
Transition: TransitionID
} | "End")

/**
 * Result of [`escaping_edges_precision`]
 */

export interface EscapingEdge {
/**
 * What escapes
 */
escaping: ({
Activity: string
} | {
Transition: TransitionID
} | "End")
/**
 * The state, as the path leading to it
 */
prefix: PathStep[]
/**
 * Weight of the state
 */
weight: number
}

export type Literal = (boolean | number | string | {
/**
 * The instant.
 */
timestamp: string
})

export type MappingEntry = (Mapping | {
/**
 * Mappings, in priority order.
 */
mappings: Mapping1[]
type: "ordered"
})
/**
 * _Types_ of attribute values in OCEL2
 */

export type OCELAttributeType = ("String" | "Time" | "Integer" | "Float" | "Boolean" | "Null")

export type TimestampFormat = ({
type: "auto"
} | {
/**
 * The format.
 */
format: string
type: "format-string"
} | {
type: "unix-seconds"
} | {
type: "unix-millis"
})
/**
 * Where an entity's timestamp comes from.
 * 
 * `deny_unknown_fields`: a misspelled key would otherwise be ignored, leaving a timestamp that
 * silently drops every row.
 */

export type TimestampSource = ({
/**
 * How to read it. `None` means auto-detection.
 */
format?: (TimestampFormat | null)
/**
 * Where the text comes from.
 */
source: ValueExpression
type: "value"
} | {
/**
 * Where the date comes from, if anywhere.
 */
date?: (TimestampPart | null)
/**
 * Where the time comes from, if anywhere.
 */
time?: (TimestampPart | null)
type: "components"
})

export interface Mapping {
type: "single"
}
/**
 * One mapping from a node's rows to entities.
 */

export interface Mapping1 {
/**
 * Display label, also used to name this mapping in diagnostics.
 */
label?: (string | null)
/**
 * The node whose rows this reads.
 */
node: string
/**
 * What to produce.
 */
target: ({
/**
 * Event attributes.
 */
attributes?: AttributeMapping[]
/**
 * Event type.
 */
event_type: ValueExpression
/**
 * Event id. `None` assigns a UUID, which is not reproducible across runs and cannot
 * be compiled to a view.
 * 
 * It is also what coalesces a fan-out: over a join of orders and their items, a `None`
 * id makes one event per item, an id naming the order one event per order, still related
 * to every item. The repeated rows count as
 * [`MappingStats::deduplicated`](super::report::MappingStats::deduplicated) while
 * `objects` below is emitted for each.
 */
id?: (ValueExpression | null)
/**
 * Objects related to this event.
 */
objects?: InlineObjectRef[]
/**
 * When it happened.
 */
timestamp: ({
/**
 * How to read it. `None` means auto-detection.
 */
format?: (TimestampFormat | null)
/**
 * Where the text comes from.
 */
source: ValueExpression
type: "value"
} | {
/**
 * Where the date comes from, if anywhere.
 */
date?: (TimestampPart | null)
/**
 * Where the time comes from, if anywhere.
 */
time?: (TimestampPart | null)
type: "components"
})
type: "event"
} | {
/**
 * Object attributes.
 */
attributes?: AttributeMapping[]
/**
 * Object id.
 */
id: ValueExpression
/**
 * Object type.
 */
object_type: ValueExpression
/**
 * When the attribute values below were observed. `None` records them as static
 * values stamped at the Unix epoch.
 */
timestamp?: (TimestampSource | null)
type: "object"
} | {
event: EventEndpoint
object: ObjectEndpoint1
/**
 * Relation qualifier.
 */
qualifier?: (ValueExpression | null)
type: "e2o"
} | {
/**
 * Relation qualifier.
 */
qualifier?: (ValueExpression | null)
source: ObjectEndpoint2
target: ObjectEndpoint3
type: "o2o"
})
/**
 * Only rows satisfying this produce anything. `None` accepts every row.
 */
when?: (Predicate | null)
}
/**
 * Maps a source column to a named OCEL attribute.
 */

export interface AttributeMapping {
/**
 * Attribute name in the resulting log.
 */
name: string
/**
 * Column to read.
 */
source_column: string
/**
 * Declared attribute type, or `None` to take the catalog's type for `source_column`.
 */
value_type?: (OCELAttributeType | null)
}
/**
 * An object related to an event declared by the same mapping.
 */

export interface InlineObjectRef {
object: ObjectEndpoint
/**
 * Relation qualifier.
 */
qualifier?: (ValueExpression | null)
}
/**
 * The object.
 */

export interface ObjectEndpoint {
/**
 * The object's id.
 */
id: ValueExpression
/**
 * The object's type. Required under [`IdRendering::TypePrefixed`] and under
 * [`MissingEndpointPolicy::Create`].
 */
object_type?: (ValueExpression | null)
/**
 * Split the id cell into several ids, producing one relation per part.
 */
split?: (SplitSpec | null)
}
/**
 * How to split one cell into several values.
 */

export interface SplitSpec {
/**
 * The splitting rule.
 */
kind: ({
/**
 * The separator.
 */
delimiter: string
type: "delimiter"
} | {
/**
 * The pattern.
 */
pattern: string
type: "regex"
})
/**
 * Trim surrounding whitespace from each part.
 */
trim: boolean
}
/**
 * One value read as a timestamp: where the text comes from, and how to read it.
 */

export interface TimestampPart {
/**
 * How to read it. `None` means auto-detection.
 */
format?: (TimestampFormat | null)
/**
 * Where the text comes from.
 */
source: ValueExpression
}
/**
 * The event.
 */

export interface EventEndpoint {
/**
 * The event's type. Required under [`IdRendering::TypePrefixed`].
 */
event_type?: (ValueExpression | null)
/**
 * The event's id.
 */
id: ValueExpression
}
/**
 * The object.
 */

export interface ObjectEndpoint1 {
/**
 * The object's id.
 */
id: ValueExpression
/**
 * The object's type. Required under [`IdRendering::TypePrefixed`] and under
 * [`MissingEndpointPolicy::Create`].
 */
object_type?: (ValueExpression | null)
/**
 * Split the id cell into several ids, producing one relation per part.
 */
split?: (SplitSpec | null)
}
/**
 * The source object.
 */

export interface ObjectEndpoint2 {
/**
 * The object's id.
 */
id: ValueExpression
/**
 * The object's type. Required under [`IdRendering::TypePrefixed`] and under
 * [`MissingEndpointPolicy::Create`].
 */
object_type?: (ValueExpression | null)
/**
 * Split the id cell into several ids, producing one relation per part.
 */
split?: (SplitSpec | null)
}
/**
 * The target object.
 */

export interface ObjectEndpoint3 {
/**
 * The object's id.
 */
id: ValueExpression
/**
 * The object's type. Required under [`IdRendering::TypePrefixed`] and under
 * [`MissingEndpointPolicy::Create`].
 */
object_type?: (ValueExpression | null)
/**
 * Split the id cell into several ids, producing one relation per part.
 */
split?: (SplitSpec | null)
}
/**
 * A node in the row graph.
 */

export interface TablePreview {
/**
 * Column names, in the order the rows are aligned to.
 */
columns: string[]
/**
 * Rows, each the same length as `columns`.
 */
rows: (string | null)[][]
}
/**
 * One table's declared shape.
 */

export interface TableSchema {
/**
 * Columns, keyed by name.
 */
columns: {
[k: string]: ColumnSchema
}
/**
 * Table name.
 */
name: string
}
/**
 * One column's declared shape.
 */

export interface ColumnSchema {
/**
 * The source's own type name, verbatim, for example `INTEGER` or `timestamp`.
 */
col_type: string
/**
 * Column name.
 */
name: string
/**
 * Whether the source permits `NULL` here.
 */
nullable: boolean
}

export type SqlDialect = ("DuckDb" | "Postgres")
/**
 * Which OCEL surface the compiler emits.
 */

export type EmissionShape = ("PerType" | "Consolidated")

/**
 * A blueprint compiled to SQL.
 * 
 * Serializable but not deserializable: [`Self::errors`] holds [`CompileError`], which is not, so
 * neither is this. Crosses a bindings boundary outbound only, as a compile binding's return
 * value.
 */

export interface CompileError {
/**
 * The mapping this is about, or `None` for a blueprint-level problem.
 */
mapping?: (MappingRef | null)
/**
 * Why it could not be compiled.
 */
reason: ({
SynthesizedId: {
/**
 * The absent field.
 */
field: string
}
} | {
DynamicTypeName: {
/**
 * Why no domain was available.
 */
detail: string
/**
 * The position whose type is dynamic.
 */
field: string
}
} | {
TypeDomainTooLarge: {
/**
 * The cap.
 */
cap: number
/**
 * The column the domain came from.
 */
column: string
/**
 * How many values it has.
 */
size: number
}
} | {
ReservedTypeName: {
/**
 * The offending type name.
 */
name: string
}
} | {
UnknownNode: {
/**
 * The node id.
 */
node: string
}
} | {
UnresolvedNodeSchema: {
/**
 * The node id.
 */
node: string
}
} | {
NodeCycle: {
/**
 * A node id taking part in the cycle.
 */
node: string
}
} | {
EmptyProjection: {
/**
 * The node id.
 */
node: string
}
} | {
EmptyUnion: {
/**
 * The node id.
 */
node: string
}
} | {
UnknownColumn: {
/**
 * The column name.
 */
column: string
/**
 * Which position referenced it.
 */
field: string
}
} | {
UndeclaredColumnKind: {
/**
 * The catalog's own type string.
 */
col_type: string
/**
 * The column name.
 */
column: string
/**
 * Which position referenced it.
 */
field: string
}
} | {
UnstableIdentityRendering: {
/**
 * The catalog's own type string.
 */
col_type: string
/**
 * The column name.
 */
column: string
/**
 * Which position referenced it.
 */
field: string
}
} | {
UnstableDisplayRendering: {
/**
 * The catalog's own type string.
 */
col_type: string
/**
 * The column name.
 */
column: string
/**
 * Which position referenced it.
 */
field: string
}
} | {
ResidualTimestamp: {
/**
 * What about it is residual.
 */
detail: string
}
} | {
UndecidableJoinKey: {
/**
 * The catalog's own type string.
 */
col_type: string
/**
 * The column name.
 */
column: string
/**
 * The join node's id.
 */
node: string
/**
 * Which side the column is on.
 */
side: string
}
} | {
InvalidRegex: {
/**
 * The compiler's message.
 */
message: string
/**
 * The pattern.
 */
pattern: string
}
} | {
InvalidTemplate: {
/**
 * What is wrong with it.
 */
reason: string
/**
 * The template text.
 */
template: string
}
} | {
AttributeCoercion: {
/**
 * The attribute name.
 */
attribute: string
/**
 * The catalog's own type string.
 */
col_type: string
/**
 * The source column.
 */
column: string
/**
 * The declared OCEL attribute type.
 */
declared: string
}
} | {
DynamicTypeAttributeConflict: {
/**
 * The attribute name.
 */
attribute: string
}
} | {
ViewCycle: {
/**
 * The relation's name.
 */
view: string
}
} | {
Invalid: {
/**
 * The rendered validation error.
 */
detail: string
}
})
}
/**
 * Points a diagnostic back at the mapping it came from.
 */

export interface MappingRef {
/**
 * What this mapping produces, derived from its target: `event "appoint officer"`,
 * `event -> object relation`, and so on. Present whether or not a `label` was typed.
 */
describes: string
/**
 * Position in the desugared, flattened mapping list this run executed.
 */
index: number
/**
 * The mapping's own label, if it has one.
 */
label?: (string | null)
/**
 * The JSON path of the authored entry this mapping came from (see `desugar_with_paths`), so
 * a diagnostic points at what the author wrote rather than a position in the flattened
 * list.
 */
path: string
}
/**
 * A data-dependent assumption the compiled relations make, as SQL that returns zero rows when
 * the assumption holds.
 */

export interface Probe {
/**
 * What it guards.
 */
kind: ("AmbiguousObjectIdentity" | "AmbiguousEventIdentity" | "AmbiguousStaticObjectAttributes" | {
StaleTypeDomain: {
/**
 * The column the domain came from.
 */
column: string
}
})
/**
 * The mapping this is about, or `None` for a whole-log check.
 */
mapping?: (MappingRef | null)
/**
 * The check itself, as a `SELECT` returning zero rows when the guard holds.
 */
sql: string
}
/**
 * One compiled relation: a name and the bare `SELECT` that defines it.
 */

export interface ViewDef {
/**
 * A bare `SELECT` body with no `CREATE` wrapper, so the same text serves a view, a CTE and
 * a `CREATE TABLE AS`.
 */
body: string
/**
 * The relation's name, unquoted.
 */
name: string
}

export interface ExtractionCatalog {
/**
 * Column domains, keyed by source id, then table name, then column name.
 */
domains: {
[k: string]: {
[k: string]: {
[k: string]: string[]
}
}
}
/**
 * A handful of real rows per table, keyed by source id then table name, to show a person
 * what the data looks like.
 * 
 * Deliberately unreachable through the [`Catalog`] trait: unlike
 * [`domains`](ExtractionCatalog::domains), a preview is incomplete, so compiling from one
 * would emit views only for the types that happened to appear first.
 */
previews?: {
[k: string]: {
[k: string]: TablePreview
}
}
/**
 * Table schemas, keyed by source id then table name.
 */
tables: {
[k: string]: {
[k: string]: TableSchema
}
}
}
/**
 * A few real rows of one table, for display only.
 * 
 * Rows are aligned to [`TablePreview::columns`] so a wide table can be read across. A cell is
 * `None` for SQL `NULL`, distinct from `Some(String::new())`.
 */

export type ExtractionError = ({
Invalid: ValidationError[]
} | {
MissingProvider: {
/**
 * The missing source id.
 */
source_id: string
}
} | {
InvalidRegex: {
/**
 * The compiler's message.
 */
message: string
/**
 * The offending pattern.
 */
pattern: string
}
} | {
JoinKeyColumnMissing: {
/**
 * The key column, as named on that side.
 */
column: string
/**
 * The `Join` node.
 */
node: string
/**
 * `"left"` or `"right"`.
 */
side: string
}
} | {
Provider: {
/**
 * The node being read when the failure happened.
 */
node: string
/**
 * The underlying error.
 */
source: ({
UnknownTable: {
/**
 * The table name.
 */
table: string
}
} | {
UnknownColumn: {
/**
 * The column name.
 */
column: string
/**
 * The table name.
 */
table: string
}
} | "QueryUnsupported" | {
Backend: {
/**
 * The backend's error message.
 */
message: string
/**
 * The table being read when the failure happened.
 */
table: string
}
})
}
} | {
Sink: {
/**
 * What was being added when the failure happened.
 */
context: string
/**
 * The underlying error.
 */
source: ({
DuplicateEvent: {
/**
 * The repeated id.
 */
id: string
}
} | {
DuplicateObject: {
/**
 * The repeated id.
 */
id: string
}
} | {
IdTypeCollision: {
/**
 * The contested id.
 */
id: string
}
} | {
UnknownType: {
/**
 * `"event"` or `"object"`.
 */
kind: string
/**
 * The undeclared type name.
 */
name: string
}
} | "InvalidRef" | {
Backend: string
})
}
} | {
IdTypeCollision: {
/**
 * The contested id.
 */
id: string
mapping: MappingRef
/**
 * The type this row wanted the id for. The type that already holds it is whatever the
 * sink reports for that id.
 */
requested_type: string
}
} | {
ConflictingAttributeType: {
/**
 * The attribute.
 */
attribute: string
/**
 * The type the later declaration gave it.
 */
conflicting: ("String" | "Time" | "Integer" | "Float" | "Boolean" | "Null")
/**
 * The type it was declared with first.
 */
declared: ("String" | "Time" | "Integer" | "Float" | "Boolean" | "Null")
/**
 * `"event"` or `"object"`.
 */
kind: string
/**
 * The entity type.
 */
type_name: string
}
} | {
DuplicateObject: {
/**
 * The repeated id.
 */
id: string
mapping: MappingRef1
}
} | {
MissingEndpoint: {
/**
 * Which endpoint (`"event"`, `"object"`, `"source"`, `"target"`, ...).
 */
endpoint: string
/**
 * The unresolved id.
 */
id: string
mapping: MappingRef2
}
} | {
MissingEndpointsAtFinalize: {
/**
 * How many relations the sink could not resolve. Usually equals an eager sink's
 * [`MissingEndpoint`](Self::MissingEndpoint) count for the same run, but can exceed it:
 * a deferring sink also stages the inline references of a `Target::Event` whose event
 * this run dropped, which an eager sink never asks about.
 */
count: number
}
})
/**
 * A reason a blueprint cannot be executed or compiled.
 */

export type ValidationError = ({
/**
 * The blueprint's version.
 */
found: number
/**
 * The newest version this build reads.
 */
supported: number
type: "unsupported-version"
} | {
/**
 * The repeated id.
 */
id: string
type: "duplicate-node-id"
} | {
/**
 * Who referred to it.
 */
from: string
/**
 * The missing id.
 */
id: string
type: "unknown-node-ref"
} | {
/**
 * One node id participating in the cycle.
 */
id: string
type: "node-cycle"
} | {
/**
 * The source id.
 */
source_id: string
type: "unknown-source"
} | {
/**
 * The source id.
 */
source_id: string
/**
 * The table name.
 */
table: string
type: "unknown-table"
} | {
/**
 * The column name.
 */
column: string
/**
 * The node whose rows were being read.
 */
node: string
type: "unknown-column"
} | {
/**
 * Which endpoint.
 */
endpoint: string
/**
 * Which mapping, by label or index.
 */
mapping: string
type: "missing-type-for-prefixing"
} | {
/**
 * Which endpoint.
 */
endpoint: string
/**
 * Which mapping, by label or index.
 */
mapping: string
type: "missing-type-for-create"
} | {
/**
 * The node id.
 */
node: string
type: "empty-union"
} | {
/**
 * The compiler's message.
 */
message: string
/**
 * The pattern.
 */
pattern: string
type: "invalid-regex"
} | {
/**
 * What is wrong with it.
 */
reason: string
/**
 * The template text.
 */
template: string
type: "invalid-template"
} | {
/**
 * The contested output column name.
 */
column: string
/**
 * The `Join` node.
 */
node: string
type: "ambiguous-join-column"
} | {
/**
 * That column's declared type, verbatim from the catalog.
 */
col_type: string
/**
 * The column compared against.
 */
column: string
/**
 * The kind `col_type` names: `text`, `integer`, `float`, `boolean` or `timestamp`.
 */
expected: string
/**
 * The literal, as authored.
 */
literal: string
/**
 * The mapping, by label or authored path, or the `Filter` node, the comparison sits in.
 */
location: string
type: "uncoercible-literal"
} | {
/**
 * The left operand's declared kind: `text`, `integer`, `float`, `boolean` or `timestamp`.
 */
left_kind: string
/**
 * The mapping, by label or authored path, or the `Filter` node, the comparison sits in.
 */
location: string
/**
 * The right operand's declared kind.
 */
right_kind: string
type: "incomparable-compare"
})

/**
 * What [`extract`](super::extract::extract) produced, beyond the OCEL itself.
 * 
 * Serializable but not deserializable: [`ExtractionError`] carries `&'static str` fields (a
 * borrow no deserializer can manufacture), so this only ever crosses a bindings boundary
 * outbound, as a `#[register_binding]` return value.
 */

export interface MappingRef1 {
/**
 * What this mapping produces, derived from its target: `event "appoint officer"`,
 * `event -> object relation`, and so on. Present whether or not a `label` was typed.
 */
describes: string
/**
 * Position in the desugared, flattened mapping list this run executed.
 */
index: number
/**
 * The mapping's own label, if it has one.
 */
label?: (string | null)
/**
 * The JSON path of the authored entry this mapping came from (see `desugar_with_paths`), so
 * a diagnostic points at what the author wrote rather than a position in the flattened
 * list.
 */
path: string
}
/**
 * The mapping whose row named the endpoint.
 */

export interface MappingRef2 {
/**
 * What this mapping produces, derived from its target: `event "appoint officer"`,
 * `event -> object relation`, and so on. Present whether or not a `label` was typed.
 */
describes: string
/**
 * Position in the desugared, flattened mapping list this run executed.
 */
index: number
/**
 * The mapping's own label, if it has one.
 */
label?: (string | null)
/**
 * The JSON path of the authored entry this mapping came from (see `desugar_with_paths`), so
 * a diagnostic points at what the author wrote rather than a position in the flattened
 * list.
 */
path: string
}
/**
 * What the sink did at [`ExtractionSink::finalize`](super::sink::ExtractionSink::finalize).
 * 
 * All zero for a sink that resolves relation endpoints eagerly, which reports everything
 * through [`per_mapping`](Self::per_mapping) instead. See
 * [`Resolution`](super::sink::Resolution).
 */

export interface FinalizeReport {
/**
 * Repeated entity ids removed at finalize: a deferring sink's share of
 * [`MappingStats::deduplicated`](super::report::MappingStats::deduplicated).
 */
duplicates_removed: number
/**
 * Objects synthesized at finalize under `on_missing_endpoint: Create`, for deferred
 * endpoints that turned out not to exist.
 */
objects_created: number
/**
 * Relations written against a [`Resolution::Deferred`] endpoint that resolved to a real
 * entity at finalize.
 */
resolved_relations: number
/**
 * Relations whose deferred endpoint did not resolve. An eager sink counts these per mapping
 * as [`DropReason::UnresolvedEndpoint`](super::report::DropReason::UnresolvedEndpoint).
 */
unresolved_endpoints: number
}
/**
 * Counts for one mapping's run.
 */

export interface MappingStats {
/**
 * Rows that tried to create an entity the sink already had. Not a loss: an object mapping
 * at event grain names the same object on every row by design. See
 * [`DuplicateObjectPolicy::Error`](super::blueprint::DuplicateObjectPolicy::Error) for what
 * turns a repeat into a loss instead.
 * 
 * One increment per row whose entity-creating call found the entity already present, across
 * mappings, since the sink is what answers.
 * 
 * Resolving a relation endpoint is never counted, so an `E2O`/`O2O` mapping reports zero
 * however often its rows repeat an id: finding an existing endpoint is the normal successful
 * case. A blueprint that wants its inline references' repeats counted can name the objects
 * with their own [`Target::Object`](super::blueprint::Target::Object) mapping.
 */
deduplicated: number
/**
 * Rows dropped, by reason. A row that matches several reasons at once (rare) is counted
 * once, under the first one detected.
 */
dropped: {
[k: string]: number
}
/**
 * Entities or relations this mapping handed to the sink, which is not the same as
 * "survived the run" for a sink that defers resolution.
 * 
 * An eager sink refuses a dangling relation at the call site, so it lands in
 * [`DropReason::UnresolvedEndpoint`] and never here. A deferring sink writes it, counts it
 * here, and deletes it at [`finalize`](super::sink::ExtractionSink::finalize), reporting it
 * in [`FinalizeReport::unresolved_endpoints`](super::sink::FinalizeReport) instead. To count
 * what a run produced, subtract `ExtractionReport::finalize.unresolved_endpoints` from the
 * total.
 */
entities_emitted: number
mapping: MappingRef3
/**
 * Rows the mapping's node produced, before `when` was applied.
 */
rows_read: number
/**
 * Attribute values that would not convert to their attribute's declared type, stored as
 * `Null`. Not a dropped row: the entity was written, with one of its attributes empty.
 */
uncoercible_attributes?: number
}
/**
 * Which mapping.
 */

export interface MappingRef3 {
/**
 * What this mapping produces, derived from its target: `event "appoint officer"`,
 * `event -> object relation`, and so on. Present whether or not a `label` was typed.
 */
describes: string
/**
 * Position in the desugared, flattened mapping list this run executed.
 */
index: number
/**
 * The mapping's own label, if it has one.
 */
label?: (string | null)
/**
 * The JSON path of the authored entry this mapping came from (see `desugar_with_paths`), so
 * a diagnostic points at what the author wrote rather than a position in the flattened
 * list.
 */
path: string
}
/**
 * One node the compiler refused to push down to its source, and why.
 */

export interface PushdownDeclined {
/**
 * The node id, as the blueprint names it.
 */
node: string
/**
 * What the compiler objected to.
 */
reason: ({
SynthesizedId: {
/**
 * The absent field.
 */
field: string
}
} | {
DynamicTypeName: {
/**
 * Why no domain was available.
 */
detail: string
/**
 * The position whose type is dynamic.
 */
field: string
}
} | {
TypeDomainTooLarge: {
/**
 * The cap.
 */
cap: number
/**
 * The column the domain came from.
 */
column: string
/**
 * How many values it has.
 */
size: number
}
} | {
ReservedTypeName: {
/**
 * The offending type name.
 */
name: string
}
} | {
UnknownNode: {
/**
 * The node id.
 */
node: string
}
} | {
UnresolvedNodeSchema: {
/**
 * The node id.
 */
node: string
}
} | {
NodeCycle: {
/**
 * A node id taking part in the cycle.
 */
node: string
}
} | {
EmptyProjection: {
/**
 * The node id.
 */
node: string
}
} | {
EmptyUnion: {
/**
 * The node id.
 */
node: string
}
} | {
UnknownColumn: {
/**
 * The column name.
 */
column: string
/**
 * Which position referenced it.
 */
field: string
}
} | {
UndeclaredColumnKind: {
/**
 * The catalog's own type string.
 */
col_type: string
/**
 * The column name.
 */
column: string
/**
 * Which position referenced it.
 */
field: string
}
} | {
UnstableIdentityRendering: {
/**
 * The catalog's own type string.
 */
col_type: string
/**
 * The column name.
 */
column: string
/**
 * Which position referenced it.
 */
field: string
}
} | {
UnstableDisplayRendering: {
/**
 * The catalog's own type string.
 */
col_type: string
/**
 * The column name.
 */
column: string
/**
 * Which position referenced it.
 */
field: string
}
} | {
ResidualTimestamp: {
/**
 * What about it is residual.
 */
detail: string
}
} | {
UndecidableJoinKey: {
/**
 * The catalog's own type string.
 */
col_type: string
/**
 * The column name.
 */
column: string
/**
 * The join node's id.
 */
node: string
/**
 * Which side the column is on.
 */
side: string
}
} | {
InvalidRegex: {
/**
 * The compiler's message.
 */
message: string
/**
 * The pattern.
 */
pattern: string
}
} | {
InvalidTemplate: {
/**
 * What is wrong with it.
 */
reason: string
/**
 * The template text.
 */
template: string
}
} | {
AttributeCoercion: {
/**
 * The attribute name.
 */
attribute: string
/**
 * The catalog's own type string.
 */
col_type: string
/**
 * The source column.
 */
column: string
/**
 * The declared OCEL attribute type.
 */
declared: string
}
} | {
DynamicTypeAttributeConflict: {
/**
 * The attribute name.
 */
attribute: string
}
} | {
ViewCycle: {
/**
 * The relation's name.
 */
view: string
}
} | {
Invalid: {
/**
 * The rendered validation error.
 */
detail: string
}
})
}
/**
 * How long a run spent, split by phase, in milliseconds. Schema discovery is a fixed cost a
 * caller holding a catalog can skip, so it is reported apart from the row reading.
 */

export interface ExtractionTiming {
/**
 * Connecting to each source and reading its schema. Zero when the caller supplied a catalog.
 */
discovery_ms: number
/**
 * Reading rows and emitting entities: `extract` itself.
 */
extraction_ms: number
}

export interface DottedChartPoints {
/**
 * X-axis values (interpretation depends on [`DottedChartXAxis`]).
 */
x: number[]
/**
 * Y-axis indices into [`DottedChartData::y_values`].
 */
y: number[]
}

export interface AttributeChange {
/**
 * Timestamp of the change.
 */
time: string
/**
 * Attribute value at this point in time.
 */
value: (number | boolean | string | null)
}

export interface TreeOptions {
/**
 * Which way the tree grows. `TopBottom` puts the roots at the top, `LeftRight` on the left.
 * Defaults to `TopBottom`, unlike [`crate::LayoutOptions::direction`].
 */
direction?: ("leftright" | "topbottom")
/**
 * How a parent-to-child edge is drawn. See [`TreeEdgeStyle`].
 */
edge_style?: ("straight" | "elbow")
/**
 * Which row a node is drawn in. See [`LevelAlignment`].
 */
level_alignment?: "by_depth"
/**
 * Gap between two depth rows, on the axis the tree grows along, in px. Defaults to `56`.
 */
row_gap?: number
/**
 * Clearance between the boxes of two neighbouring siblings, in px. Defaults to `28`.
 */
sibling_gap?: number
/**
 * Clearance between two nodes that face each other on the contours of different subtrees,
 * in px. Defaults to `28`.
 */
subtree_gap?: number
}

export type OCELAttributeValue = (number | boolean | string | null)

export type EventIndex = number

export type ObjectIndex = number

export interface ObjectInvolvementCounts {
/**
 * The maximum number of objects of a given type involved in a single instance.
 */
max: number
/**
 * The minimum number of objects of a given type involved in a single instance.
 */
min: number
}

export interface OcTypeGraphEdge {
/**
 * The relation's qualifier, shown on the edge.
 */
qualifier?: (string | null)
/**
 * Index of the source type.
 */
source: number
/**
 * Index of the target type.
 */
target: number
}
/**
 * An event type or object type.
 */

export interface OcTypeGraphNode {
/**
 * How many events or objects have this type, shown under the name.
 */
count?: (number | null)
/**
 * Event type or object type.
 */
kind: ("event" | "object")
/**
 * The type's name.
 */
label: string
}

export type OcdfgNodeRef = ({
kind: "start"
name: string
} | {
kind: "end"
name: string
} | {
kind: "activity"
name: string
})
/**
 * How many objects of a type an event has, as OC-DECLARE's involvement classes: at least none
 * or one, at most one or several.
 */

export interface AnnotationsFor_OcdfgNodeRef {
/**
 * By edge.
 */
edges: [[string, DfgNodeRef, DfgNodeRef], EdgeAnnotation][]
/**
 * By node, as one more line in the node.
 */
nodes: [OcdfgNodeRef, NodeAnnotation][]
}
/**
 * How an edge is labeled, weighted and drawn, instead of the model's defaults.
 */

export type OcpnNodeRef = ({
index: number
kind: "place"
} | {
index: number
kind: "transition"
})
/**
 * How many objects of a type an event has, as OC-DECLARE's involvement classes: at least none
 * or one, at most one or several.
 */

export interface AnnotationsFor_OcpnNodeRef {
/**
 * By edge.
 */
edges: [number, EdgeAnnotation][]
/**
 * By node, as one more line in the node.
 */
nodes: [OcpnNodeRef, NodeAnnotation][]
}
/**
 * How an edge is labeled, weighted and drawn, instead of the model's defaults.
 */

export interface PetriStyle {
base?: BaseStyle
/**
 * Fill of a silent transition.
 */
silent_fill?: string
/**
 * Color of the tokens and their counts.
 */
token?: string
}
/**
 * Colors and paddings shared with every other model.
 */

export type EventHash = number

/**
 * A partial order trace of [`Event`]s.
 * Contains all events of a trace and their particular partial relations.
 */

export interface Event {
/**
 * Event attributes
 */
attributes: Attribute[]
}

export interface EventLogClassifier {
/**
 * List of attribute keys to consider for the _class identity_
 */
keys: string[]
/**
 * Name of the classifier
 */
name: string
}
/**
 * Everything that steers one layout run.
 */

export interface ResolvedStep {
edge: TypeEdge
/**
 * Whether the edge is traversed in reverse direction.
 */
reverse: boolean
}
/**
 * The typed edge traversed in this step.
 */

export interface TypeEdge {
/**
 * Relationship qualifier this edge represents.
 */
qualifier: string
/**
 * Source type of the edge.
 */
source: ({
Event: string
} | {
Object: string
})
/**
 * Target type of the edge.
 */
target: ({
Event: string
} | {
Object: string
})
}

export interface Connection {
/**
 * Source entity of the connection.
 */
source: ({
Event: EventIndex
} | {
Object: ObjectIndex
})
/**
 * Timestamp of the source (only present if the source is an event).
 */
source_time?: (string | null)
/**
 * Target entity of the connection.
 */
target: ({
Event: EventIndex
} | {
Object: ObjectIndex
})
/**
 * Timestamp of the target (only present if the target is an event).
 */
target_time?: (string | null)
}
/**
 * Metrics and throughput for the connections.
 */

export interface ResolvedPathSchema {
/**
 * The starting type.
 */
source: ({
Event: string
} | {
Object: string
})
/**
 * Ordered traversal steps with embedded typed edges.
 */
steps: ResolvedStep[]
/**
 * The ending type.
 */
target: ({
Event: string
} | {
Object: string
})
}
/**
 * One step of a [`ResolvedPathSchema`]: a typed edge plus traversal direction.
 */

export type PetriNodeRef = ({
index: PlaceID
kind: "place"
} | {
index: TransitionID
kind: "transition"
})
/**
 * Id of a place, handed out by its [`PetriNet`] in creation order
 */

export interface AnnotationsFor_PetriNodeRef {
/**
 * By edge.
 */
edges: [[PetriNodeRef, PetriNodeRef], EdgeAnnotation][]
/**
 * By node, as one more line in the node.
 */
nodes: [PetriNodeRef, NodeAnnotation][]
}
/**
 * How an edge is labeled, weighted and drawn, instead of the model's defaults.
 */

export interface OperatorColors {
/**
 * Concurrency.
 */
concurrency?: string
/**
 * Exclusive choice.
 */
exclusive_choice?: string
/**
 * Inclusive choice.
 */
inclusive_choice?: string
/**
 * Interleaving.
 */
interleaving?: string
/**
 * Loop.
 */
loop_?: string
/**
 * Sequence.
 */
sequence?: string
}

export interface OcpnDiscoveryOptions {
/**
 * Activities to keep. If this is `None`, every activity is kept.
 * 
 * The other activities' events are removed from each flattened log before mining, so the
 * nets describe the log without them. An object left without events adds no trace.
 */
activities_to_use?: (string[] | null)
/**
 * How the Petri net of each object type is discovered from its flattened log, by default
 * `IMf` at `0.2`, The [DFG variant](InductiveMiner::Dfg) reads log only once, good for large data.
 */
miner?: (InductiveMinerOptions | InductiveMinerDfgOptions)
/**
 * Object types to discover a net for. If this is `None`, every object type of the log is used.
 * 
 * Each type's net and variable arcs are discovered independently, so leaving a type out does
 * not change the nets of the others.
 */
object_types_to_use?: (string[] | null)
/**
 * Fraction of an activity's executions that may involve other than exactly one object of a
 * type while its arc to that type still counts as normal.
 * 
 * The default `0.0` is the strict reading. A small tolerance keeps data-quality noise from
 * making arcs variable.
 */
variable_arc_tolerance?: number
}
/**
 * IM, `IMf` or `IMa`, which recurse on the log.
 */

export interface ObjectCentricPetriNetJson {
/**
 * The arcs, each between a place and a transition.
 */
arcs: JsonArc[]
/**
 * Tokens per place at the end, by place name.
 */
final_marking: {
[k: string]: number
}
/**
 * Tokens per place at the start, by place name.
 */
initial_marking: {
[k: string]: number
}
/**
 * The places, each belonging to one object type.
 */
places: JsonPlace[]
/**
 * The transitions, each appearing once even when several object types share it.
 */
transitions: JsonTransition[]
}
/**
 * An arc from a place to a transition or the other way round.
 */

export interface OcpnBuildOptions {
annotations?: AnnotationsFor_OcpnNodeRef
/**
 * Object types drawn as a row of badges in the transition of an activity, by activity,
 * e.g., types that take part without places of their own. See [`super::badges`].
 */
badges?: {
[k: string]: TypeBadge[]
}
/**
 * Flow direction. `None` is the model's own default.
 */
direction?: (Direction | null)
/**
 * Fields of the engine options to change, as a partial
 * [`LayoutOptions`](graphlay::LayoutOptions) object deep-merged over the model's preset and
 * the direction, e.g., `{"routing": {"style": "diagonal"}}`. `null` changes nothing.
 */
layout_patch?: (LayoutOptions | null)
}
/**
 * Labels, layout weights and line widths by node and arc. An arc's label replaces its
 * weight, and a node's is one more line.
 */

export interface StyleOverrides {
/**
 * By edge index.
 */
edges?: {
[k: string]: ElementStyle
}
/**
 * By node index.
 */
nodes?: {
[k: string]: ElementStyle
}
}
/**
 * A change to how one node or edge is drawn, e.g., to highlight, dim or annotate it.
 * 
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 * 
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 */

export type SearchSeed = ("greedy" | "handoff" | "exact")

/**
 * The cells and counts of a [`ReflowResult`].
 */

export interface ReflowCell {
/**
 * The activity.
 */
activity: string
/**
 * For an implied cell, what determines it.
 */
determinedBy?: (Determination | null)
/**
 * The most distinct objects of the type per event of the activity.
 */
maxObjects: number
/**
 * The fewest distinct objects of the type per event of the activity. A recorded cell counts
 * the recorded participations, an added cell the added ones.
 */
minObjects: number
/**
 * The object type.
 */
objectType: string
/**
 * The cell's participations (distinct event and object pairs).
 */
participations: number
/**
 * `false` for a cell expansion added, which always flows.
 */
recorded: boolean
/**
 * Whether the participations flow.
 */
state: ("flow" | "implied" | "involved")
}
/**
 * The reconstruction that recovers an implied cell: the last step of the shortest chain from
 * the flow cells at its activity.
 */

export interface Determination {
/**
 * The object type whose cell at the same activity the participations are recomputed
 * from. It flows or is implied itself.
 */
from: string
reconstruction: Reconstruction
}
/**
 * How they are recomputed.
 */

export interface Reconstruction {
/**
 * Share of the activity's events at which the recomputed objects are exactly the recorded
 * ones, at least the determination threshold.
 */
share: number
/**
 * How the objects are recomputed.
 */
via: ({
kind: "recorded"
/**
 * The relations, at least one.
 */
relations: QualifiedRelation[]
} | {
kind: "image"
} | {
kind: "preimage"
})
}
/**
 * A recorded object-to-object relation, by qualifier and direction.
 */

export interface QualifiedRelation {
/**
 * The object-to-object qualifier.
 */
qualifier: string
/**
 * Whether the recorded edges run from the reconstructed type to the reconstructing one.
 */
reversed: boolean
}
/**
 * Sizes and how the search went.
 */

export interface ReflowStats {
/**
 * Unrecorded cells in the flow layer.
 */
added: number
/**
 * Directly-follows arcs of the flow layer.
 */
arcsFlow: number
/**
 * Directly-follows arcs (per object type) when every recorded cell flows.
 */
arcsRecorded: number
/**
 * Paths counted as not entailing because one step reached too many events.
 */
cappedPaths?: number
/**
 * Facts the flow layer entails, all of them for a preserving layer.
 */
entailed?: number
/**
 * Unrecorded cells a relation writes, admitted or not.
 */
expansionCandidates: number
/**
 * Facts the abstraction extracts over the candidate cells.
 */
facts: number
/**
 * Recorded cells that flow.
 */
flow: number
/**
 * Recorded cells that are implied.
 */
implied: number
/**
 * Recorded cells that are involved.
 */
involved: number
/**
 * Whether the work limit stopped the search or expansion early.
 */
limitReached: boolean
/**
 * Cells the repair phase added back.
 */
repaired: number
/**
 * The seed of the layer the search kept, `None` if the layer was given.
 */
seed?: (SearchSeed | null)
/**
 * Work done, in the unit of [`ReflowOptions::max_work`].
 */
work: number
}

export type output_id = (string | null)

export interface DBTranslationInput {
database: DatabaseType
table_mappings: TableMappings
tree: BindingBoxTree
}

export interface AutoDiscoverConstraintsRequest {
countConstraints?: (CountConstraintOptions | null)
eventuallyFollowsConstraints?: (EventuallyFollowsConstraintOptions | null)
orConstraints?: (ORConstraintOptions | null)
}

export interface AutoDiscoverConstraintsResponse {
constraints: [string, BindingBoxTree][]
}

export interface EvalPageRequest {
/**
 * For each returned row, count the rows of these child nodes that extend it into
 * [`BindingRow::child_counts`].
 */
childNodes?: (number[] | null)
evalVersion: number
limit: number
nodeIndex: number
offset: number
/**
 * Only the rows that extend this row of the parent box.
 */
parent?: (ParentRow | null)
/**
 * None = both; Some(true) = only violated; Some(false) = only satisfied.
 */
violated?: (boolean | null)
}
/**
 * A row of a parent box, given by the id of the element bound to each variable. A row of a child
 * box extends it when it binds each of these variables to the same element.
 */

export interface EvalPageResponse {
/**
 * Total rows after filtering (offset+limit applied AFTER).
 */
filteredCount: number
rows: BindingRow[]
}

export interface EvaluateBoxTreeSummary {
bindingsSkipped: boolean
/**
 * Monotonic version counter. Every new evaluation bumps it; page requests
 * must carry the version they think is current, or the server rejects.
 */
evalVersion: number
/**
 * One entry per evaluation node, index-aligned with `evaluation_results`.
 */
nodeSummaries: NodeSummary[]
}

export interface ActivityStatistics {
num_evs_per_ot_type: {
[k: string]: number[]
}
num_obs_of_ot_per_ev: {
[k: string]: number[]
}
}

export interface OCDeclareDiscoveryOptions {
/**
 * Activities to use for the discovery. If this is `None`, all activities of the OCEL are used
 */
acts_to_use?: (string[] | null)
/**
 * The arrow types to consider when deriving the final constraints
 * 
 * Should be non-empty!
 */
considered_arrow_types: OCDeclareArcType[]
/**
 * What min/max counts to use for the candidate filtering step (when the arrow type is determined)
 * 
 * @minItems 2
 * @maxItems 2
 */
counts_for_filter: [(number | null), (number | null)]
/**
 * What min/max counts to use for the candidate generation steps
 * 
 * @minItems 2
 * @maxItems 2
 */
counts_for_generation: [(number | null), (number | null)]
/**
 * Noise threshold (i.e., what fraction of events are allowed to violate a discovered constraint)
 */
noise_threshold: number
/**
 * Determines if/how object-to-object relationships are considered
 */
o2o_mode: ("None" | "Direct" | "Reversed" | "Bidirectional")
/**
 * Object types to use for the discovery. If this is `None`, all object types of the OCEL are used
 * 
 * An object-to-object association is only used if both of its object types are selected.
 */
object_types_to_use?: (string[] | null)
/**
 * If/how the discovered constraints should be reduced
 */
reduction: ("None" | "Lossless" | "Lossy")
/**
 * Determines if the object involvement of discovered constraints should be made more
 * precise/strict after initial discovery and reduction
 */
refinement: boolean
}

export interface OCDeclareArc {
/**
 * Arc type, modeling temporal relation
 */
arc_type: ("AS" | "EF" | "EP" | "DF" | "DP")
/**
 * First tuple element: min count (optional), Second: max count (optional)
 * 
 * @minItems 2
 * @maxItems 2
 */
counts: [(number | null), (number | null)]
/**
 * Source node (e.g., triggering activity)
 */
from: string
label: OCDeclareArcLabel
/**
 * Target node (e.g., target activity)
 */
to: string
}
/**
 * Arc label specifying object involvement criteria
 */

export interface BinnedEdgeDurationStats {
/**
 * Bin center values (in milliseconds)
 */
bin_centers_ms: number[]
/**
 * Human-readable bin edge labels
 */
bin_labels: string[]
/**
 * Maximum duration in milliseconds
 */
max_ms: number
/**
 * Minimum duration in milliseconds
 */
min_ms: number
/**
 * Percentage of total for each bin
 */
percentages: number[]
/**
 * Total number of duration values
 */
total_count: number
}

export type OCDeclareReductionMode = ("None" | "Lossless" | "Lossy")

export type AttrScope = ("event" | "object")

export type OcelAttributeStats = ({
count: number
hist_bin_edges: number[]
hist_counts: number[]
kind: "Float"
max: number
mean: number
min: number
null_count: number
} | {
count: number
hist_bin_edges: number[]
hist_counts: number[]
kind: "Integer"
max: number
mean: number
min: number
null_count: number
} | {
count: number
distinct: number
kind: "Str"
null_count: number
top_values: AttrValueCount[]
} | {
false_count: number
kind: "Bool"
null_count: number
true_count: number
} | {
count: number
hist_bin_edges_ms: number[]
hist_counts: number[]
kind: "Time"
max: string
min: string
null_count: number
} | {
kind: "Empty"
})

/**
 * One distinct categorical value + how often it occurs.
 */

export type Nullable_ElementRelations = (ElementRelations | null)

/**
 * The relations of one event or object. Each list holds at most `limit` entries. The `num_`
 * fields count all of them.
 */

export type IndexOrID = ({
id: string
} | {
index: number
})

export type Nullable_EventWithIndex = (EventWithIndex | null)

export type Nullable_ObjectWithIndex = (ObjectWithIndex | null)

export interface OCELGraphOptions {
maxDistance: number
/**
 * Stop adding nodes once the graph has this many. Defaults to [`DEFAULT_MAX_GRAPH_NODES`].
 */
maxNodes?: (number | null)
relsSizeIgnoreThreshold: number
root: string
rootIsObject: boolean
spanningTree: boolean
}

export type Nullable_OCELGraph = (OCELGraph | null)

export interface OCELInfo {
/**
 * Per activity and object type: (min, max) number of objects of that type per event.
 */
activity_involvements: {
[k: string]: {
/**
 * @minItems 2
 * @maxItems 2
 */
[k: string]: [number, number]
}
}
e2o_types: {
[k: string]: {
/**
 * @minItems 2
 * @maxItems 2
 */
[k: string]: [number, string[]]
}
}
event_types: OCELType[]
num_events: number
num_objects: number
o2o_types: {
[k: string]: {
/**
 * @minItems 2
 * @maxItems 2
 */
[k: string]: [number, string[]]
}
}
object_types: OCELType[]
}
/**
 * OCEL Event/Object Type
 */

export interface SampleIds {
event_ids: string[]
object_ids: string[]
}

export interface ElementSearchHit {
id: string
is_event: boolean
type_name: string
}

export interface OCELTypeStats {
event_type_counts: {
[k: string]: number
}
object_type_counts: {
[k: string]: number
}
}

export interface PathSchemaDetailOptions {
/**
 * Must match the value used for enumeration/discovery so `schema_index` stays valid.
 */
allowed_types?: (PathTypeRef[] | null)
bounded_seconds?: (number | null)
max_connections?: (number | null)
max_length: number
schema_index: number
selection: SelectionMode
source: PathTypeRef
target?: (PathTypeRef | null)
temporal: TemporalMode
}
/**
 * A reference to an OCEL type: an event type or object type, by name. Mirrors rust4pm's
 * `TypeRef` (event and object type names are not disjoint, so the kind is carried along).
 */

export type Nullable_PathSchemaDetail = (PathSchemaDetail | null)

/**
 * Detailed result for one schema under chosen temporal / selection options.
 */

export interface PathSchemaOptions {
/**
 * Optional set of types the intermediate steps may pass through; `None` allows all. The
 * source and target are always permitted, so only the steps in between are constrained.
 */
allowed_types?: (PathTypeRef[] | null)
/**
 * Time window in seconds when `temporal` is `Bounded`.
 */
bounded_seconds?: (number | null)
/**
 * Global cap on connections per schema (safety limit).
 */
max_connections?: (number | null)
max_length: number
/**
 * Keep only the top-k schemas (by selectivity) in the result.
 */
max_schemas?: (number | null)
selection: SelectionMode
/**
 * Optional selectivity threshold for early termination.
 */
selectivity_threshold?: (number | null)
source: PathTypeRef
target?: (PathTypeRef | null)
temporal: TemporalMode
}
/**
 * A reference to an OCEL type: an event type or object type, by name. Mirrors rust4pm's
 * `TypeRef` (event and object type names are not disjoint, so the kind is carried along).
 */

export interface PathSchemaResult {
/**
 * Number of distinct connection-equivalence classes among all enumerated schemas.
 */
equivalence_class_count: number
rows: PathSchemaRow[]
source: PathTypeRef
total_sources: number
}
/**
 * One enumerated schema with its metrics, for the heatmap table.
 */

export interface PathEnumerateOptions {
/**
 * Optional set of types the intermediate steps may pass through; `None` allows all. The
 * source and target are always permitted, so only the steps in between are constrained.
 */
allowed_types?: (PathTypeRef[] | null)
max_length: number
source: PathTypeRef
target?: (PathTypeRef | null)
}
/**
 * A reference to an OCEL type: an event type or object type, by name. Mirrors rust4pm's
 * `TypeRef` (event and object type names are not disjoint, so the kind is carried along).
 */

export interface PathSchemaInfo {
index: number
length: number
schema: string
source: PathTypeRef
steps: PathSchemaStep[]
target: PathTypeRef
}
/**
 * A reference to an OCEL type: an event type or object type, by name. Mirrors rust4pm's
 * `TypeRef` (event and object type names are not disjoint, so the kind is carried along).
 */

export interface PathTypeGraph {
edges: PathTypeEdge[]
nodes: PathTypeNode[]
}
/**
 * A qualified relationship edge in the OCEL type graph.
 */

export interface OCEL {
/**
 * Event Types in OCEL
 */
eventTypes: OCELType[]
/**
 * Events contained in OCEL
 */
events?: OCELEvent[]
/**
 * Object Types in OCEL
 */
objectTypes: OCELType[]
/**
 * Objects contained in OCEL
 */
objects?: OCELObject[]
}
/**
 * OCEL Event/Object Type
 */

export interface VariantAlignmentResult {
/**
 * The variant's activity sequence
 */
activities: string[]
/**
 * How many traces follow this variant
 */
frequency: number
/**
 * The alignment result or error for this variant
 */
result: ({
Ok: AlignmentResult
} | {
Err: AlignmentError
})
}
/**
 * Alignment Result
 */

export interface FitnessResult {
/**
 * Average trace fitness (across all traces)
 */
average_fitness: number
/**
 * Log fitness, as the total computed fitness (summing up the costs for all traces)
 */
log_fitness: number
/**
 * Fraction of traces that perfectly fit (i.e., whose alignment has no log moves and no
 * model moves of visible transitions)
 */
perfectly_fitting_frac: number
/**
 * The total cost, summed up from all traces
 */
total_costs: number
}

export interface DfgBuildOptions {
annotations?: AnnotationsFor_DfgNodeRef
/**
 * Object types drawn as a row of badges in the box of an activity, by activity. See
 * [`super::badges`].
 */
badges?: {
[k: string]: TypeBadge[]
}
/**
 * Flow direction. `None` is the model's own default.
 */
direction?: (Direction | null)
/**
 * Fields of the engine options to change, as a partial
 * [`LayoutOptions`](graphlay::LayoutOptions) object deep-merged over the model's preset and
 * the direction, e.g., `{"routing": {"style": "diagonal"}}`. `null` changes nothing.
 */
layout_patch?: (LayoutOptions | null)
/**
 * Draw the artificial START / END terminals. On by default.
 */
terminals?: boolean
}
/**
 * Labels, layout weights and line widths by node and edge, instead of the counts.
 */

export interface Layout {
bounds: Rect
/**
 * One entry per input edge, in [`crate::EdgeId`] order.
 */
edges: EdgeRoute[]
/**
 * Where a merged edge branches off a shared trunk ([`crate::Routing::merge_edges`]), for a
 * renderer to mark with a dot. Empty unless edges were merged.
 */
junctions?: Point2[]
/**
 * The swimlanes of a drawing with [`crate::GroupLanes::Strict`] lanes, in order along the
 * order axis. Empty otherwise.
 */
lanes?: Lane[]
/**
 * Number of layers in a layered drawing, or of depth rows in a tidy tree. `0` for an empty
 * graph.
 */
layer_count: number
/**
 * One entry per input node, in [`crate::NodeId`] order.
 */
nodes: Placement[]
/**
 * Edges the layering saw the other way round: Those the cycle breaker reversed, plus those
 * with [`crate::Edge::reverse_for_ranking`] (an edge that is both is not listed). Their
 * polylines still run source to target.
 */
reversed: EdgeId[]
stats: LayoutStats
}
/**
 * Bounding box of every node box, polyline point and label anchor, without padding.
 */

export interface ModelLayoutRequest {
/**
 * The model element behind each graph edge.
 */
edges: DfgEdgeRef[]
/**
 * The model element behind each graph node.
 */
nodes: DfgNodeRef[]
request: LayoutRequest
}
/**
 * The graph, preset and options patch, for the engine.
 */

export interface DfgStyle {
base?: BaseStyle
/**
 * Fill of the END terminal.
 */
end_fill?: string
/**
 * Fill of the START terminal.
 */
start_fill?: string
}
/**
 * Colors and paddings shared with every other model.
 */

export interface Scene {
attrs?: Attrs
/**
 * Colour of a rectangle filling the whole view box, padding included. `None` leaves the
 * background transparent.
 */
background?: (string | null)
/**
 * User `<defs>` content, emitted verbatim.
 */
defs?: RawSvg[]
/**
 * The edges, painted in list order.
 */
edges?: SceneEdge[]
font?: FontSpec
/**
 * Custom markers, for [`MarkerRef::Custom`].
 */
markers?: MarkerDef[]
/**
 * The nodes, painted in list order.
 */
nodes?: SceneNode[]
/**
 * Whether edges are painted under or over the nodes.
 */
order?: ("edges_under_nodes" | "edges_over_nodes")
/**
 * Fragments and panels drawn under or over the graph.
 */
overlays?: Overlay[]
/**
 * Space kept around the scene's bounding box.
 */
padding?: number
/**
 * Reusable fragments, emitted whether or not anything uses them.
 */
symbols?: SymbolDef[]
}
/**
 * Attributes for the root `<svg>` element.
 */

export type Nullable_Palette = (Palette | null)

/**
 * The six colours every drawable falls back to.
 * 
 * Pass the on-screen theme's resolved colours here so an export matches the screen.
 */

export interface AlphaPPPConfig {
/**
 * Absolute threshold for weighted DFG cleaning
 */
absolute_df_clean_thresh: number
/**
 * Balance threshold (for filtering place candidates)
 */
balance_thresh: number
/**
 * Fitness threshold (for filtering place candidates)
 */
fitness_thresh: number
/**
 * Log repair threshold for loops (wrt. to weighted DFG)
 */
log_repair_loop_df_thresh_rel: number
/**
 * Log repair threshold for skips (wrt. to weighted DFG)
 */
log_repair_skip_df_thresh_rel: number
/**
 * Relative threshold for weighted DFG cleaning
 */
relative_df_clean_thresh: number
/**
 * Replay threshold (for filtering place candidates)
 */
replay_thresh: number
}

export interface AcceptingPetriNet {
final_marking: Marking
initial_marking: Marking1
/**
 * The places, indexed by [`PlaceID`]
 */
places: Place[]
/**
 * The transitions, indexed by [`TransitionID`]
 */
transitions: Transition[]
}
/**
 * The marking a complete run ends in
 */

export type InductiveMiner = (InductiveMinerOptions | InductiveMinerDfgOptions)

/**
 * IM, `IMf` or `IMa`, which recurse on the log.
 */

export interface Operator {
/**
 * The children nodes of the operator node
 */
children: Node[]
/**
 * The [`OperatorType`] of the tree itself
 */
operator_type: ("Sequence" | "ExclusiveChoice" | "Concurrency" | "Loop" | "Interleaving" | "InclusiveChoice")
}

export interface ProcessTree {
/**
 * The root of the object-centric process tree
 */
root: Node
}

export interface OCDirectlyFollowsGraph {
/**
 * The DFG per object type
 */
object_type_to_dfg: {
[k: string]: DirectlyFollowsGraph
}
}
/**
 * A directly-follows graph of [`Activity`]s, with its start and end activities.
 * Activities and directly-follows relations are annotated with their frequency, and start and
 * end activities with how many traces start or end with them.
 */

export interface PathSchemaQuery {
/**
 * Whether a schema may revisit the same type.
 */
allow_cycles: boolean
/**
 * Optional set of types the intermediate steps may pass through; `None` allows all. The
 * source (the start) and the target (when one is given) are always permitted, so only the
 * steps in between are constrained.
 */
allowed_types?: (TypeRef[] | null)
/**
 * Maximum number of steps per schema.
 */
max_length: number
/**
 * Maximum number of schemas to enumerate (see [`enumerate_schemas`]).
 */
max_schemas?: number
params: PathConnectionParams
/**
 * A reference to an OCEL type: an event type or an object type, by name.
 * 
 * Type-level analogue of [`EntityRef`] (which references an instance). Event and object
 * types live in separate namespaces, so the same name can denote both; carrying the kind
 * here keeps them distinct everywhere a type is named.
 */
source: ({
Event: string
} | {
Object: string
})
/**
 * Optional target type; if `None`, schemas to any type are enumerated.
 */
target?: (TypeRef | null)
}
/**
 * Connection-finding parameters.
 */

export interface PathSchemaDiscovery {
/**
 * Connection-equivalence classes over the enumerated schemas.
 */
equivalence_classes: ConnectionEquivalenceClass[]
/**
 * Whether schema enumeration hit a limit, so `schemas` may be incomplete.
 */
schema_limit_reached: boolean
/**
 * Enumerated schemas with their stats.
 */
schemas: DiscoveredSchema[]
/**
 * Source entity type the query started from.
 */
source_type: string
/**
 * Total number of source-type entities.
 */
total_sources: number
}
/**
 * A group of schemas that connect the same set of (source, target) pairs.
 */

export type EscapingEdgesPreset = ("default" | "prom" | "pm4py")

export interface EscapingEdgesOptions {
/**
 * Whether to count escaping edges in the initial state. Without it, only the activities the
 * traces start with count as available there.
 */
count_escaping_edges_at_start?: boolean
/**
 * Whether an activity only counts as available if the final marking can still be reached
 * after it, so that the dead ends of an unsound net are not counted as allowed behavior
 */
exclude_dead_ends?: boolean
/**
 * Where the paths through the model come from
 */
log_paths?: ({
Aligned: {
options: AlignmentOptions
}
} | "ReplayUntilDeviation")
/**
 * Whether to return every escaping edge
 */
report_escaping_edges?: boolean
/**
 * Limit on the markings visited per search (following silent transitions, or checking that
 * the final marking can be reached). Reaching it can make the precision wrong in either
 * direction, see [`EscapingEdgesPrecision::search_limit_reached`].
 */
search_limit?: (number | null)
/**
 * How silent transitions take part
 */
silent_transitions?: ("Skip" | "AsActivities")
/**
 * How traces that end in a state count there
 */
trace_ends?: ("Ignore" | "Weigh" | "AsActivity")
}
/**
 * How to align the variants
 */

export interface EscapingEdgesPrecision {
/**
 * Every escaping edge, if `report_escaping_edges` was set
 */
escaping_edges?: (EscapingEdge[] | null)
/**
 * Number of states with a positive weight
 */
num_states: number
/**
 * Weighted share of available behavior that the log takes, `1.0` if nothing is available
 */
precision: number
/**
 * Whether a search stopped at `search_limit` somewhere, which can make `precision` too high
 * (fewer activities available after silent transitions) or too low (a dead end counted as
 * completing)
 */
search_limit_reached: boolean
/**
 * Traces only measured up to the first step the model could not follow (a deviation, or a
 * search stopped at `search_limit`)
 */
truncated_traces: number
/**
 * Traces left out because their alignment failed (e.g., a search limit was reached, or the
 * trace is too long)
 */
unaligned_traces: number
/**
 * Sum over all states of their weight times the number of available activities
 */
weighted_available: number
/**
 * Sum over all states of their weight times the number of escaping edges
 */
weighted_escaping: number
}
/**
 * An activity (or transition) the model allows in a state, but no trace takes there
 */

export interface EventTimestampOptions {
/**
 * Event attribute key used to identify the activity name.
 */
activity_key: string
/**
 * Number of time bins to aggregate events into.
 */
num_bins: number
/**
 * Event attribute key used to extract the timestamp.
 */
timestamp_key: string
}

export interface AggregatedEventTimestamps {
/**
 * All distinct activity names found in the log.
 */
activities: string[]
/**
 * Width of each bin in milliseconds, which is also the spacing of the bin centers.
 * 
 * Bins are keyed by their center, so one spans
 * `[center - bin_width_ms / 2, center + bin_width_ms / 2)`. `0` means there are no bins.
 */
bin_width_ms: number
/**
 * Event counts per bin timestamp (millis) per activity name.
 */
events_per_timestamp: {
/**
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^-?\d+$".
 */
[k: string]: {
[k: string]: number
}
}
}

export interface Map_of_string {
[k: string]: string
}

export type ValueExpression = ({
/**
 * Column name.
 */
column: string
type: "column"
} | {
type: "constant"
/**
 * The value.
 */
value: string
} | {
/**
 * The template.
 */
template: string
type: "template"
} | {
/**
 * Parts, tried in order.
 */
parts: ValueExpression[]
type: "coalesce"
})

export type Predicate = ({
/**
 * Conditions.
 */
conditions: Predicate[]
type: "and"
} | {
/**
 * Conditions.
 */
conditions: Predicate[]
type: "or"
} | {
/**
 * The negated condition.
 */
condition: Predicate
type: "not"
} | {
/**
 * Left side.
 */
left: ({
/**
 * Column name.
 */
column: string
type: "column"
} | {
type: "literal"
/**
 * The literal.
 */
value: (boolean | number | string | {
/**
 * The instant.
 */
timestamp: string
})
})
/**
 * Operator.
 */
op: ("eq" | "ne" | "lt" | "le" | "gt" | "ge")
/**
 * Right side.
 */
right: ({
/**
 * Column name.
 */
column: string
type: "column"
} | {
type: "literal"
/**
 * The literal.
 */
value: (boolean | number | string | {
/**
 * The instant.
 */
timestamp: string
})
})
type: "compare"
} | {
/**
 * Column name.
 */
column: string
type: "is-null"
} | {
/**
 * Column name.
 */
column: string
type: "is-empty"
} | {
/**
 * Column name.
 */
column: string
/**
 * Regular expression.
 */
regex: string
type: "matches"
} | {
/**
 * Column name.
 */
column: string
type: "in"
/**
 * Accepted values.
 */
values: Literal[]
})

export interface Blueprint {
/**
 * How entity ids are rendered.
 */
id_rendering?: ("raw" | "type-prefixed")
/**
 * The mappings.
 */
mappings: MappingEntry[]
/**
 * The row graph.
 */
nodes: Node[]
/**
 * What to do about a repeated object id.
 */
on_duplicate_object?: ("first-wins" | "error")
/**
 * What to do about relations naming a missing entity.
 */
on_missing_endpoint?: ("drop" | "create" | "error")
/**
 * Schema version. Checked against [`super::MODEL_VERSION`] during validation.
 */
version: number
}
/**
 * One independent mapping.
 */

export interface CompiledOcel {
dialect: SqlDialect
errors: CompileError[]
probes: Probe[]
shape: EmissionShape
views: ViewDef[]
}
/**
 * A mapping that produced no view, and why.
 * 
 * Compilation never fails wholesale: an uncompilable mapping is skipped and recorded here, and
 * everything else still compiles.
 * 
 * Serializable but not deserializable: [`RejectReason`] is not, so neither is this.
 */

export type Nullable_ExtractionCatalog = (ExtractionCatalog | null)

/**
 * The concrete, serializable [`Catalog`].
 * 
 * This is the form that crosses a bindings boundary, that an editor holds and sends back, and
 * that gets pinned to disk so a compile can be reproduced against a schema that has since
 * changed.
 */

export interface ExtractionReport {
/**
 * Non-fatal problems collected while running: a policy configured to error
 * (`on_duplicate_object: Error`, `on_missing_endpoint: Error`), or an attribute type two
 * mappings disagreed on. Extraction continues past these. See [`ExtractionError`] for what
 * aborts it instead.
 * 
 * Capped at [`MAX_REPORTED_ERRORS`], with the remainder counted in
 * [`errors_suppressed`](Self::errors_suppressed).
 */
errors: ExtractionError[]
/**
 * Non-fatal problems the run hit past [`MAX_REPORTED_ERRORS`], which
 * [`errors`](Self::errors) therefore does not name. Zero for every run under the cap.
 */
errors_suppressed: number
finalize: FinalizeReport
/**
 * One entry per mapping executed, in desugared blueprint order: the order the author wrote
 * the mappings in, with each ordered group expanded in place. Not execution order,
 * which is multi-pass and grouped by node. Each entry's [`MappingRef::path`] names the
 * authored entry.
 */
per_mapping: MappingStats[]
/**
 * Nodes whose source could have executed the whole node but the compiler declined to build
 * the query for, paired with the reason, and deduplicated per node.
 * 
 * Always safe, since the executor runs the node itself. Reported because falling back on a
 * `Join` is the one execution path whose memory grows with the data, so this explains a
 * non-zero [`rows_materialized`](Self::rows_materialized).
 */
pushdown_declined: PushdownDeclined[]
/**
 * Rows every `Join`/`Union` materialization this run performed produced, summed across
 * materializations rather than peaked: an upper bound on peak buffered rows. A cached
 * materialization is counted once, when computed.
 * 
 * Zero when no mapping's node graph contains a `Join` or `Union`, since a pure
 * `Source -> Filter` chain streams. Zero is therefore a witness that the run streamed.
 */
rows_materialized: number
/**
 * Where the run's wall-clock time went.
 * 
 * `None` from [`extract`](super::extract::extract) itself, which is handed open providers
 * and cannot know what they cost to obtain. The runner that owns the connections fills this
 * in, as the `extraction-dbcon` bindings do. Also kept out of `extract` because
 * `std::time::Instant` panics on `wasm32-unknown-unknown`.
 */
timing?: (ExtractionTiming | null)
}
/**
 * The mapping whose row collided.
 */

export type Nullable_uint = (number | null)

export interface DottedChartOptions {
/**
 * Color-axis mode.
 */
color_axis: ("Activity" | "Resource" | "Case" | {
EventAttribute: string
} | {
CaseAttribute: string
})
/**
 * Event attribute key used to extract the timestamp.
 */
timestamp_key: string
/**
 * X-axis mode.
 */
x_axis: ("Time" | "TimeSinceCaseStart" | "TimeRelativeToCaseDuration" | "StepNumberSinceCaseStart")
/**
 * Y-axis mode.
 */
y_axis: ("Case" | "Resource" | {
EventAttribute: string
} | {
CaseAttribute: string
})
}

export interface DottedChartData {
/**
 * Points grouped by color-axis value.
 */
dots_per_color: {
[k: string]: DottedChartPoints
}
/**
 * Ordered list of y-axis labels (index corresponds to [`DottedChartPoints::y`] values).
 */
y_values: string[]
}
/**
 * A series of (x, y) coordinates for one color group in a dotted chart.
 */

export interface ObjectAttributeChanges {
/**
 * Attribute change traces keyed by attribute name.
 * 
 * Each entry contains the chronological list of value changes
 * for that attribute.
 */
traces: {
[k: string]: AttributeChange[]
}
}
/**
 * A single attribute value change at a point in time.
 */

export interface ProcessVariant {
/**
 * The activity sequence of the variant as activity names
 */
activities: string[]
/**
 * Number of cases corresponding to this variant
 */
count: number
/**
 * Percentage of total cases corresponding to this variant
 */
percentage: number
}

export type InductiveMinerVariant = ("IM" | "IMf" | "IMa" | "IMd" | "IMfd")

export type InductiveMinerPreset = ("default" | "thesis" | "prom" | "pm4py")

export interface TreeRequest {
graph?: Graph
options?: TreeOptions
}
/**
 * The rooted tree or forest to lay out.
 */

export type Nullable_string = (string | null)

export interface OCELAppendBatch {
/**
 * Event types to declare. Attributes of an already declared type are merged.
 */
event_types?: OCELType[]
/**
 * Events to add
 */
events?: OCELEvent[]
/**
 * Object types to declare. Attributes of an already declared type are merged.
 */
object_types?: OCELType[]
/**
 * Objects to add. An object whose id already exists, or occurs earlier in the batch, is
 * updated instead: Its attribute values are added to the histories and its relationships
 * are added as O2O relationships.
 */
objects?: OCELObject[]
}
/**
 * OCEL Event/Object Type
 */

export interface OCELAppendSummary {
/**
 * Number of events added
 */
events_added: number
/**
 * Number of objects added
 */
objects_added: number
/**
 * Number of objects that existed before the batch and received attribute values or
 * relationships
 */
objects_updated: number
}

export type Nullable_Array_of_string = (string[] | null)

export type Nullable_OCELAttributeValue = (OCELAttributeValue | null)
/**
 * OCEL Attribute Values
 */

export type Nullable_EventIndex = (EventIndex | null)
/**
 * An Event Index
 * 
 * Points to an event in the context of a given OCEL
 */

export type Nullable_OCELType = (OCELType | null)

/**
 * OCEL Event/Object Type
 */

export type Nullable_ObjectIndex = (ObjectIndex | null)
/**
 * An Object Index
 * 
 * Points to an object in the context of a given OCEL
 */

export interface Map_of_Map_of_ObjectInvolvementCounts {
[k: string]: {
[k: string]: ObjectInvolvementCounts
}
}
/**
 * Stores statistics on the number of objects of a certain type involved with an activity or in an O2O relationship.
 */

export interface OCDeclareBuildOptions {
/**
 * Flow direction. `None` is the model's own default.
 */
direction?: (Direction | null)
/**
 * Activities that become nodes even if no arc connects them, e.g., one just added in an
 * editor.
 */
extra_activities?: string[]
/**
 * Widen each activity box to fit its label.
 */
fit_node_width?: boolean
/**
 * Per activity, how many objects of each type one of its events involves, shown under its
 * name.
 */
involvements?: {
[k: string]: {
[k: string]: ObjectInvolvementCounts
}
}
/**
 * How the arcs show their object types.
 */
labels?: ("names" | "dots")
/**
 * Fields of the engine options to change, as a partial
 * [`LayoutOptions`](graphlay::LayoutOptions) object deep-merged over the model's preset and
 * the direction, e.g., `{"routing": {"style": "diagonal"}}`. `null` changes nothing.
 */
layout_patch?: (LayoutOptions | null)
/**
 * Merge an EF (DF) arc and an EP (DP) arc mirroring it with the same object types into one
 * edge, which shows the EF (DF) arc's count bounds.
 */
merge_mirrored_arcs?: boolean
/**
 * Rank EP and DP arcs backwards, so the drawing reads forwards in time.
 */
reverse_backward_arcs?: boolean
}
/**
 * Stores statistics on the number of objects of a certain type involved with an activity or in an O2O relationship.
 */

export interface OCDeclareStyle {
/**
 * Width of an arc's line.
 */
arc_width?: number
base?: BaseStyle
/**
 * How far towards white an activity's color is washed for its fill.
 */
fill_lightness?: number
/**
 * Color of the markers, and of an arc that names no object type.
 */
marker?: string
/**
 * Side of a marker's box.
 */
marker_size?: number
/**
 * Draw the activities in the base node colors instead of tinting each one.
 */
plain_activities?: boolean
}
/**
 * Colors and paddings shared with every other model.
 */

export interface OcTypeGraph {
/**
 * The E2O and O2O relations, one per source type, target type and qualifier.
 */
edges: OcTypeGraphEdge[]
/**
 * The event types and object types.
 */
nodes: OcTypeGraphNode[]
}
/**
 * A relation between two types, by their index in [`OcTypeGraph::nodes`]. One from an event type
 * is an E2O relation, one from an object type an O2O relation, which is drawn dashed.
 */

export interface OcTypeGraphBuildOptions {
/**
 * Flow direction. `None` is the model's own default.
 */
direction?: (Direction | null)
/**
 * Fields of the engine options to change, as a partial
 * [`LayoutOptions`](graphlay::LayoutOptions) object deep-merged over the model's preset and
 * the direction, e.g., `{"routing": {"style": "diagonal"}}`. `null` changes nothing.
 */
layout_patch?: (LayoutOptions | null)
}
/**
 * Everything that steers one layout run.
 */

export interface OcTypeGraphStyle {
base?: BaseStyle
/**
 * Width of a relation's line.
 */
edge_width?: number
/**
 * How far towards white a type's color is washed for its fill.
 */
fill_lightness?: number
/**
 * Dash pattern of an O2O relation.
 */
o2o_dash?: string
}
/**
 * Colors and paddings shared with every other model.
 */

export interface OcdfgBuildOptions {
annotations?: AnnotationsFor_OcdfgNodeRef
/**
 * Object types drawn as a row of badges in the box of an activity, by activity. See
 * [`super::badges`].
 */
badges?: {
[k: string]: TypeBadge[]
}
/**
 * Flow direction. `None` is the model's own default.
 */
direction?: (Direction | null)
/**
 * Fields of the engine options to change, as a partial
 * [`LayoutOptions`](graphlay::LayoutOptions) object deep-merged over the model's preset and
 * the direction, e.g., `{"routing": {"style": "diagonal"}}`. `null` changes nothing.
 */
layout_patch?: (LayoutOptions | null)
/**
 * Object types to draw, in this order. Empty draws all of them, by name.
 */
object_types?: string[]
/**
 * Draw each object type's START / END terminals. On by default.
 */
terminals?: boolean
}
/**
 * Labels, layout weights and line widths by node and edge, instead of the counts.
 */

export interface OcdfgStyle {
base?: BaseStyle
/**
 * How far towards white an object type's color is washed for the play or stop mark on its
 * START and END terminals.
 */
fill_lightness?: number
}
/**
 * Colors and paddings shared with every other model.
 */

export interface OcpnStyle {
petri?: PetriStyle
/**
 * How far towards white a place's fill is from its object type's color.
 */
place_fill_lightness?: number
/**
 * SVG dash pattern of a variable arc, e.g., `"6 3"`. Empty draws it solid.
 */
variable_arc_dash?: string
/**
 * Line width of a variable arc. The layout keeps room for the default width.
 */
variable_arc_width?: number
}
/**
 * Transitions, silent transitions, markings and the colors shared with every other model.
 */

export type AttributeValue = ({
content: string
type: "String"
} | {
content: string
type: "Date"
} | {
content: number
type: "Int"
} | {
content: number
type: "Float"
} | {
content: boolean
type: "Boolean"
} | {
content: string
type: "ID"
} | {
content: Attribute[]
type: "List"
} | {
content: Attribute[]
type: "Container"
} | {
/**
 * @maxItems 0
 */
content: []
type: "None"
})

export interface Attribute {
/**
 * Attribute key
 */
key: string
/**
 * Child attributes (nested)
 */
own_attributes?: (Attribute[] | null)
/**
 * Attribute value
 */
value: AttributeValue
}

export interface PartialOrderTrace {
/**
 * Trace-level attributes
 */
attributes: Attribute[]
/**
 * A mapping from an [`Event`]'s hash value [`EventHash`] to the [`Event`] itself.
 */
event_map: {
[k: string]: Event
}
/**
 * The partial relations between the [`Event`]s contained in the [`PartialOrderTrace`].
 */
partial_relations: [EventHash, EventHash][]
}
/**
 * An event consists of multiple (event) attributes ([Attributes])
 * 
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 */

export interface PartialOrderBuildOptions {
classifier?: EventLogClassifier
/**
 * Flow direction. `None` is the model's own default.
 */
direction?: (Direction | null)
/**
 * Fields of the engine options to change, as a partial
 * [`LayoutOptions`](graphlay::LayoutOptions) object deep-merged over the model's preset and
 * the direction, e.g., `{"routing": {"style": "diagonal"}}`. `null` changes nothing.
 */
layout_patch?: (LayoutOptions | null)
}
/**
 * What an event is labeled with.
 */

export interface PartialOrderStyle {
base?: BaseStyle
}
/**
 * Colors and paddings shared with every other model.
 */

export interface PathSchemaConnections {
/**
 * The connections, with entities referenced by their OCEL index.
 */
connections: Connection[]
/**
 * Whether the connection limit was reached (results may be incomplete).
 */
limit_reached: boolean
/**
 * Human-readable schema string.
 */
schema: string
/**
 * Whether selectivity-based early termination was triggered.
 */
selectivity_pruned: boolean
stats: SchemaStats
}
/**
 * A discovered connection between two entities, with timestamps.
 * 
 * Only source and target are materialized (not the full intermediate path).
 */

export type Nullable_TypeRef = (TypeRef | null)
/**
 * A reference to an OCEL type: an event type or an object type, by name.
 * 
 * Type-level analogue of [`EntityRef`] (which references an instance). Event and object
 * types live in separate namespaces, so the same name can denote both; carrying the kind
 * here keeps them distinct everywhere a type is named.
 */

export type Nullable_Array_of_TypeRef = (TypeRef[] | null)
/**
 * A reference to an OCEL type: an event type or an object type, by name.
 * 
 * Type-level analogue of [`EntityRef`] (which references an instance). Event and object
 * types live in separate namespaces, so the same name can denote both; carrying the kind
 * here keeps them distinct everywhere a type is named.
 */

export interface PathSchemaEnumeration {
/**
 * Whether enumeration hit a limit (results may be incomplete).
 */
limit_reached: boolean
/**
 * The enumerated schemas.
 */
schemas: ResolvedPathSchema[]
}
/**
 * A self-contained, serializable path schema: edges are embedded, so no [`TypeGraph`]
 * is needed to interpret or traverse it. Produced via [`PathSchema::resolve`].
 */

export interface PetriBuildOptions {
annotations?: AnnotationsFor_PetriNodeRef
/**
 * Flow direction. `None` is the model's own default.
 */
direction?: (Direction | null)
/**
 * Fields of the engine options to change, as a partial
 * [`LayoutOptions`](graphlay::LayoutOptions) object deep-merged over the model's preset and
 * the direction, e.g., `{"routing": {"style": "diagonal"}}`. `null` changes nothing.
 */
layout_patch?: (LayoutOptions | null)
}
/**
 * Labels, layout weights and line widths by node and arc. An arc's label replaces its
 * weight, and a node's is one more line.
 */

export interface ProcessTreeBuildOptions {
/**
 * Which way the tree grows. `None` means top to bottom.
 */
direction?: (Direction | null)
/**
 * Fields of the tidy-tree options to change, as a partial [`TreeOptions`] object deep-merged
 * over [`ProcessTreeBuildOptions::tree_options`], e.g., `{"row_gap": 60}`. `null` changes
 * nothing.
 */
layout_patch?: (TreeOptions | null)
/**
 * How the tree is drawn. It also sets the node sizes and gaps.
 */
look?: ("classic" | "color_coded")
}
/**
 * What steers a tidy-tree layout.
 */

export interface ProcessTreeStyle {
base?: BaseStyle
/**
 * Fill of a leaf box in the classic look.
 */
leaf_fill?: string
operator_colors?: OperatorColors
/**
 * Fill of an operator circle in the classic look.
 */
operator_fill?: string
/**
 * Point size of the operator symbol in the classic look.
 */
operator_symbol_size?: number
/**
 * Color of the operator symbol in the classic look.
 */
operator_text?: string
/**
 * Fill of a silent leaf in the classic look.
 */
silent_fill?: string
/**
 * Color of a silent leaf's tau in the color-coded look.
 */
silent_text?: string
}
/**
 * Colors and paddings shared with every other model.
 */

export interface ReflowOptions {
/**
 * Which facts must stay visible or entailed.
 */
abstraction?: "ordering"
/**
 * Also consider unrecorded cells that a relation of the object schema admits.
 */
expand?: boolean
/**
 * Share of an expanded cell's participations that must fall inside the recorded lifetime
 * of their object.
 */
lifetimeShare?: number
/**
 * Work limit for expansion and search, counted from operations and scaled to roughly
 * nanoseconds, so the outcome does not depend on the machine. The result is preserving
 * either way.
 */
maxWork?: number
/**
 * How the flow layer is searched.
 */
search?: ("heuristic" | "exact")
/**
 * Share of an activity's events at which a reconstruction must give exactly the recorded
 * objects for a cell to count as determined.
 */
theta?: number
}

export interface AnnotatedOcpnOptions {
discovery?: OcpnDiscoveryOptions
/**
 * Also draw the non-flow cells as places. An involved cell gets a self-loop place, or a
 * place before and after its transition if no object takes part twice. An implied cell gets
 * a copy of the determining flow type's places.
 */
places?: boolean
}
/**
 * How the net is discovered from the flow projection.
 */

export interface AnnotatedOcpnDrawing {
ocpn: ObjectCentricPetriNetJson
options: OcpnBuildOptions
overrides: StyleOverrides
}
/**
 * The net in its flat JSON form.
 */

export interface ReflowSummary {
/**
 * Activities, sorted.
 */
activities: string[]
/**
 * Every recorded cell and every added one, with the fewest and most objects per event.
 */
cells: ReflowCell[]
/**
 * Object types, sorted.
 */
objectTypes: string[]
stats: ReflowStats
}
/**
 * One cell of the result.
 */

export interface ReflowCellRef {
/**
 * The activity.
 */
activity: string
/**
 * The object type.
 */
objectType: string
}

export interface Bindings {
  "app_bindings::app_ping": { args: {}; ret: string };
  "app_bindings::check_constraints_box": { args: {
    "ocel": SlimLinkedOCELHandle;
    "tree": BindingBoxTree;
    "measure_performance"?: boolean;
    "output_id"?: output_id;
    }; ret: EvaluateBoxTreeResultHandle };
  "app_bindings::create_db_query": { args: {
    "input": DBTranslationInput;
    }; ret: string };
  "app_bindings::discover_constraints": { args: {
    "ocel": SlimLinkedOCELHandle;
    "options": AutoDiscoverConstraintsRequest;
    }; ret: AutoDiscoverConstraintsResponse };
  "app_bindings::eval_results_page": { args: {
    "ocel": SlimLinkedOCELHandle;
    "eval": EvaluateBoxTreeResultHandle;
    "request": EvalPageRequest;
    }; ret: EvalPageResponse };
  "app_bindings::eval_summary": { args: {
    "ocel": SlimLinkedOCELHandle;
    "eval": EvaluateBoxTreeResultHandle;
    }; ret: EvaluateBoxTreeSummary };
  "app_bindings::export_filter_box": { args: {
    "ocel": SlimLinkedOCELHandle;
    "tree": BindingBoxTree;
    "output_id"?: output_id;
    }; ret: SlimLinkedOCELHandle };
  "app_bindings::oc_declare_activity_statistics": { args: {
    "ocel": SlimLinkedOCELHandle;
    "activity": string;
    }; ret: ActivityStatistics };
  "app_bindings::oc_declare_discover": { args: {
    "ocel": SlimLinkedOCELHandle;
    "options"?: OCDeclareDiscoveryOptions;
    }; ret: OCDeclareArc[] };
  "app_bindings::oc_declare_edge_statistics": { args: {
    "ocel": SlimLinkedOCELHandle;
    "arc": OCDeclareArc;
    }; ret: BinnedEdgeDurationStats };
  "app_bindings::oc_declare_evaluate_arcs": { args: {
    "ocel": SlimLinkedOCELHandle;
    "arcs": OCDeclareArc[];
    }; ret: number[] };
  "app_bindings::oc_declare_project_arcs": { args: {
    "arcs": OCDeclareArc[];
    "activities": string[];
    "reduction"?: OCDeclareReductionMode;
    }; ret: OCDeclareArc[] };
  "app_bindings::oc_declare_template_string": { args: {
    "arcs": OCDeclareArc[];
    }; ret: string };
  "app_bindings::ocel_attribute_stats": { args: {
    "ocel": SlimLinkedOCELHandle;
    "scope": AttrScope;
    "type_name": string;
    "attribute": string;
    }; ret: OcelAttributeStats };
  "app_bindings::ocel_element_relations": { args: {
    "ocel": SlimLinkedOCELHandle;
    "is_object": boolean;
    "id": string;
    "limit": number;
    }; ret: Nullable_ElementRelations };
  "app_bindings::ocel_get_event": { args: {
    "ocel": SlimLinkedOCELHandle;
    "specifier": IndexOrID;
    }; ret: Nullable_EventWithIndex };
  "app_bindings::ocel_get_object": { args: {
    "ocel": SlimLinkedOCELHandle;
    "specifier": IndexOrID;
    }; ret: Nullable_ObjectWithIndex };
  "app_bindings::ocel_graph": { args: {
    "ocel": SlimLinkedOCELHandle;
    "options": OCELGraphOptions;
    }; ret: Nullable_OCELGraph };
  "app_bindings::ocel_info": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: OCELInfo };
  "app_bindings::ocel_sample_ids": { args: {
    "ocel": SlimLinkedOCELHandle;
    "limit": number;
    }; ret: SampleIds };
  "app_bindings::ocel_search_elements": { args: {
    "ocel": SlimLinkedOCELHandle;
    "query": string;
    "limit": number;
    }; ret: ElementSearchHit[] };
  "app_bindings::ocel_stats": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: OCELTypeStats };
  "app_bindings::ocpq_path_schema_detail": { args: {
    "ocel": SlimLinkedOCELHandle;
    "options": PathSchemaDetailOptions;
    }; ret: Nullable_PathSchemaDetail };
  "app_bindings::ocpq_path_schema_discover": { args: {
    "ocel": SlimLinkedOCELHandle;
    "options": PathSchemaOptions;
    }; ret: PathSchemaResult };
  "app_bindings::ocpq_path_schema_enumerate": { args: {
    "ocel": SlimLinkedOCELHandle;
    "options": PathEnumerateOptions;
    }; ret: PathSchemaInfo[] };
  "app_bindings::ocpq_path_schema_type_graph": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: PathTypeGraph };
  "process_mining::add_init_exit_events_to_ocel": { args: {
    "ocel": OCEL;
    "output_id"?: output_id;
    }; ret: OCELHandle };
  "process_mining::align_trace": { args: {
    "net": AcceptingPetriNetHandle;
    "trace": string[];
    "options"?: AlignmentOptions;
    }; ret: AlignmentResult };
  "process_mining::align_variants": { args: {
    "net": AcceptingPetriNetHandle;
    "projection": EventLogActivityProjectionHandle;
    "options"?: AlignmentOptions;
    }; ret: VariantAlignmentResult[] };
  "process_mining::compute_fitness": { args: {
    "net": AcceptingPetriNetHandle;
    "alignments": VariantAlignmentResult[];
    "options"?: AlignmentOptions;
    }; ret: FitnessResult };
  "process_mining::conversion_rate": { args: {
    "ocel": SlimLinkedOCELHandle;
    "activity": string;
    "source_type": string;
    "target_type": string;
    }; ret: number };
  "process_mining::dfg_layout": { args: {
    "dfg": DirectlyFollowsGraph;
    "options"?: DfgBuildOptions;
    }; ret: Layout };
  "process_mining::dfg_layout_request": { args: {
    "dfg": DirectlyFollowsGraph;
    "options"?: DfgBuildOptions;
    }; ret: ModelLayoutRequest };
  "process_mining::dfg_scene_from_layout": { args: {
    "dfg": DirectlyFollowsGraph;
    "layout": Layout;
    "options"?: DfgBuildOptions;
    "style"?: DfgStyle;
    "overrides"?: StyleOverrides;
    }; ret: Scene };
  "process_mining::dfg_svg": { args: {
    "dfg": DirectlyFollowsGraph;
    "options"?: DfgBuildOptions;
    "style"?: DfgStyle;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::dfg_svg_from_layout": { args: {
    "dfg": DirectlyFollowsGraph;
    "layout": Layout;
    "options"?: DfgBuildOptions;
    "style"?: DfgStyle;
    "overrides"?: StyleOverrides;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::discover_alphappp_net": { args: {
    "log": EventLogActivityProjectionHandle;
    "options"?: AlphaPPPConfig;
    }; ret: AcceptingPetriNet };
  "process_mining::discover_dfg": { args: {
    "event_log": EventLogHandle;
    }; ret: DirectlyFollowsGraph };
  "process_mining::discover_inductive_net": { args: {
    "log": EventLogActivityProjectionHandle;
    "miner"?: InductiveMiner;
    }; ret: AcceptingPetriNet };
  "process_mining::discover_inductive_tree": { args: {
    "log": EventLogActivityProjectionHandle;
    "miner"?: InductiveMiner;
    }; ret: ProcessTree };
  "process_mining::discover_oc_declare": { args: {
    "ocel": SlimLinkedOCELHandle;
    "options"?: OCDeclareDiscoveryOptions;
    }; ret: OCDeclareArc[] };
  "process_mining::discover_ocdfg": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: OCDirectlyFollowsGraph };
  "process_mining::discover_ocpn": { args: {
    "ocel": SlimLinkedOCELHandle;
    "options"?: OcpnDiscoveryOptions;
    }; ret: ObjectCentricPetriNetJson };
  "process_mining::discover_path_schemas": { args: {
    "ocel": SlimLinkedOCELHandle;
    "query": PathSchemaQuery;
    }; ret: PathSchemaDiscovery };
  "process_mining::escaping_edges_options": { args: {
    "preset"?: EscapingEdgesPreset;
    }; ret: EscapingEdgesOptions };
  "process_mining::escaping_edges_precision": { args: {
    "net": AcceptingPetriNetHandle;
    "log": EventLogActivityProjectionHandle;
    "options"?: EscapingEdgesOptions;
    }; ret: EscapingEdgesPrecision };
  "process_mining::escaping_edges_precision_from_alignments": { args: {
    "net": AcceptingPetriNetHandle;
    "alignments": VariantAlignmentResult[];
    "options"?: EscapingEdgesOptions;
    }; ret: EscapingEdgesPrecision };
  "process_mining::event_object_type_counts": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: [string, string, number][] };
  "process_mining::event_timestamp_histogram": { args: {
    "log": EventLogHandle;
    "options"?: EventTimestampOptions;
    }; ret: AggregatedEventTimestamps };
  "process_mining::extraction_column_domain": { args: {
    "connections": Map_of_string;
    "source_id": string;
    "table": string;
    "column": string;
    }; ret: string[] };
  "process_mining::extraction_column_domain_items": { args: {
    "sources": Map_of_string;
    "source_id": string;
    "table": string;
    "column": string;
    }; ret: string[] };
  "process_mining::extraction_compile": { args: {
    "blueprint": Blueprint;
    "catalog": ExtractionCatalog;
    "shape": EmissionShape;
    "dialect"?: SqlDialect;
    }; ret: CompiledOcel };
  "process_mining::extraction_connection_kinds": { args: {}; ret: string[] };
  "process_mining::extraction_discover_catalog": { args: {
    "connections": Map_of_string;
    }; ret: ExtractionCatalog };
  "process_mining::extraction_discover_catalog_items": { args: {
    "sources": Map_of_string;
    }; ret: ExtractionCatalog };
  "process_mining::extraction_run": { args: {
    "blueprint": Blueprint;
    "connections": Map_of_string;
    "catalog"?: Nullable_ExtractionCatalog;
    "output_id": string;
    }; ret: ExtractionReport };
  "process_mining::extraction_run_items": { args: {
    "blueprint": Blueprint;
    "sources": Map_of_string;
    "catalog"?: Nullable_ExtractionCatalog;
    "output_id"?: output_id;
    }; ret: SlimLinkedOCELHandle };
  "process_mining::extraction_table_preview": { args: {
    "connections": Map_of_string;
    "source_id": string;
    "table": string;
    "limit"?: Nullable_uint;
    }; ret: TablePreview };
  "process_mining::extraction_table_preview_items": { args: {
    "sources": Map_of_string;
    "source_id": string;
    "table": string;
    "limit"?: Nullable_uint;
    }; ret: TablePreview };
  "process_mining::extraction_validate": { args: {
    "blueprint": Blueprint;
    "catalog": ExtractionCatalog;
    }; ret: ValidationError[] };
  "process_mining::flatten_ocel_on": { args: {
    "ocel": SlimLinkedOCELHandle;
    "object_type": string;
    "output_id"?: output_id;
    }; ret: EventLogHandle };
  "process_mining::get_dfg_of_object_type": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob_type": string;
    }; ret: [[string, string], number][] };
  "process_mining::get_dotted_chart": { args: {
    "log": EventLogHandle;
    "options"?: DottedChartOptions;
    }; ret: DottedChartData };
  "process_mining::get_object_attribute_changes": { args: {
    "ocel": SlimLinkedOCELHandle;
    "object_id": string;
    }; ret: ObjectAttributeChanges };
  "process_mining::get_projection_activities": { args: {
    "projection": EventLogActivityProjectionHandle;
    }; ret: string[] };
  "process_mining::get_top_n_variants": { args: {
    "projection": EventLogActivityProjectionHandle;
    "n": number;
    }; ret: ProcessVariant[] };
  "process_mining::get_variants": { args: {
    "projection": EventLogActivityProjectionHandle;
    }; ret: ProcessVariant[] };
  "process_mining::get_variants_of_object_type": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob_type": string;
    }; ret: [string[], number][] };
  "process_mining::inductive_miner_options": { args: {
    "variant": InductiveMinerVariant;
    "preset"?: InductiveMinerPreset;
    "noise_threshold"?: number;
    }; ret: InductiveMiner };
  "process_mining::layout_graph": { args: {
    "request": LayoutRequest;
    }; ret: Layout };
  "process_mining::layout_tree": { args: {
    "request": TreeRequest;
    }; ret: Layout };
  "process_mining::locel_add_e2o": { args: {
    "ocel": SlimLinkedOCELHandle;
    "event": number;
    "object": number;
    "qualifier": string;
    }; ret: boolean };
  "process_mining::locel_add_event": { args: {
    "ocel": SlimLinkedOCELHandle;
    "event_type": string;
    "time": string;
    "id"?: Nullable_string;
    "attributes"?: OCELAttributeValue[];
    "relationships"?: [string, number][];
    }; ret: number };
  "process_mining::locel_add_event_type": { args: {
    "ocel": SlimLinkedOCELHandle;
    "event_type": string;
    "attributes"?: OCELTypeAttribute[];
    }; ret: null };
  "process_mining::locel_add_o2o": { args: {
    "ocel": SlimLinkedOCELHandle;
    "from_obj": number;
    "to_obj": number;
    "qualifier": string;
    }; ret: boolean };
  "process_mining::locel_add_object": { args: {
    "ocel": SlimLinkedOCELHandle;
    "object_type": string;
    "id"?: Nullable_string;
    "attributes"?: [string, OCELAttributeValue][][];
    "relationships"?: [string, number][];
    }; ret: number };
  "process_mining::locel_add_object_attribute_value": { args: {
    "ocel": SlimLinkedOCELHandle;
    "object": number;
    "attribute": string;
    "time": string;
    "value": OCELAttributeValue;
    }; ret: null };
  "process_mining::locel_add_object_type": { args: {
    "ocel": SlimLinkedOCELHandle;
    "object_type": string;
    "attributes"?: OCELTypeAttribute[];
    }; ret: null };
  "process_mining::locel_append_batch": { args: {
    "ocel": SlimLinkedOCELHandle;
    "batch": OCELAppendBatch;
    }; ret: OCELAppendSummary };
  "process_mining::locel_delete_e2o": { args: {
    "ocel": SlimLinkedOCELHandle;
    "event": number;
    "object": number;
    }; ret: boolean };
  "process_mining::locel_delete_o2o": { args: {
    "ocel": SlimLinkedOCELHandle;
    "from_obj": number;
    "to_obj": number;
    }; ret: boolean };
  "process_mining::locel_get_e2o": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ev": number;
    }; ret: [string, number][] };
  "process_mining::locel_get_e2o_rev": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob": number;
    }; ret: [string, number][] };
  "process_mining::locel_get_e2o_rev_ids": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob_id": string;
    }; ret: Nullable_Array_of_string };
  "process_mining::locel_get_ev_attr_val": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ev": number;
    "attr_name": string;
    }; ret: Nullable_OCELAttributeValue };
  "process_mining::locel_get_ev_by_id": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ev_id": string;
    }; ret: Nullable_EventIndex };
  "process_mining::locel_get_ev_id": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ev": number;
    }; ret: string };
  "process_mining::locel_get_ev_ids_of_type": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ev_type": string;
    }; ret: string[] };
  "process_mining::locel_get_ev_time": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ev": number;
    }; ret: string };
  "process_mining::locel_get_ev_type": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ev_type": string;
    }; ret: Nullable_OCELType };
  "process_mining::locel_get_ev_type_of": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ev": number;
    }; ret: string };
  "process_mining::locel_get_ev_types": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: string[] };
  "process_mining::locel_get_evs_of_type": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ev_type": string;
    }; ret: number[] };
  "process_mining::locel_get_full_ev": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ev": number;
    }; ret: OCELEvent };
  "process_mining::locel_get_full_ob": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob": number;
    }; ret: OCELObject };
  "process_mining::locel_get_o2o": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob": number;
    }; ret: [string, number][] };
  "process_mining::locel_get_o2o_rev": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob": number;
    }; ret: [string, number][] };
  "process_mining::locel_get_ob_activity_trace": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob": number;
    }; ret: string[] };
  "process_mining::locel_get_ob_attr_vals": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob": number;
    "attr_name": string;
    }; ret: [string, OCELAttributeValue][] };
  "process_mining::locel_get_ob_by_id": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob_id": string;
    }; ret: Nullable_ObjectIndex };
  "process_mining::locel_get_ob_id": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob": number;
    }; ret: string };
  "process_mining::locel_get_ob_ids_of_type": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob_type": string;
    }; ret: string[] };
  "process_mining::locel_get_ob_type": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob_type": string;
    }; ret: Nullable_OCELType };
  "process_mining::locel_get_ob_type_of": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob": number;
    }; ret: string };
  "process_mining::locel_get_ob_types": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: string[] };
  "process_mining::locel_get_obs_of_type": { args: {
    "ocel": SlimLinkedOCELHandle;
    "ob_type": string;
    }; ret: number[] };
  "process_mining::locel_new": { args: {
    "output_id"?: output_id;
    }; ret: SlimLinkedOCELHandle };
  "process_mining::num_cases": { args: {
    "projection": EventLogActivityProjectionHandle;
    }; ret: number };
  "process_mining::num_events": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: number };
  "process_mining::num_objects": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: number };
  "process_mining::num_variants": { args: {
    "projection": EventLogActivityProjectionHandle;
    }; ret: number };
  "process_mining::oc_declare_conformance": { args: {
    "ocel": SlimLinkedOCELHandle;
    "arc": OCDeclareArc;
    }; ret: number };
  "process_mining::oc_declare_involvements": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: Map_of_Map_of_ObjectInvolvementCounts };
  "process_mining::oc_declare_layout": { args: {
    "arcs": OCDeclareArc[];
    "options"?: OCDeclareBuildOptions;
    }; ret: Layout };
  "process_mining::oc_declare_layout_request": { args: {
    "arcs": OCDeclareArc[];
    "options"?: OCDeclareBuildOptions;
    }; ret: ModelLayoutRequest };
  "process_mining::oc_declare_scene_from_layout": { args: {
    "arcs": OCDeclareArc[];
    "layout": Layout;
    "options"?: OCDeclareBuildOptions;
    "style"?: OCDeclareStyle;
    "overrides"?: StyleOverrides;
    }; ret: Scene };
  "process_mining::oc_declare_svg": { args: {
    "arcs": OCDeclareArc[];
    "options"?: OCDeclareBuildOptions;
    "style"?: OCDeclareStyle;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::oc_declare_svg_from_layout": { args: {
    "arcs": OCDeclareArc[];
    "layout": Layout;
    "options"?: OCDeclareBuildOptions;
    "style"?: OCDeclareStyle;
    "overrides"?: StyleOverrides;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::oc_perf_sojourn_per_event": { args: {
    "ocel": SlimLinkedOCELHandle;
    "top_k"?: Nullable_uint;
    }; ret: [string, number][] };
  "process_mining::oc_perf_sync_per_event": { args: {
    "ocel": SlimLinkedOCELHandle;
    "top_k"?: Nullable_uint;
    }; ret: [string, number, string][] };
  "process_mining::oc_type_graph_from_ocel": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: OcTypeGraph };
  "process_mining::oc_type_graph_layout": { args: {
    "graph": OcTypeGraph;
    "options"?: OcTypeGraphBuildOptions;
    }; ret: Layout };
  "process_mining::oc_type_graph_layout_request": { args: {
    "graph": OcTypeGraph;
    "options"?: OcTypeGraphBuildOptions;
    }; ret: ModelLayoutRequest };
  "process_mining::oc_type_graph_scene_from_layout": { args: {
    "graph": OcTypeGraph;
    "layout": Layout;
    "options"?: OcTypeGraphBuildOptions;
    "style"?: OcTypeGraphStyle;
    "overrides"?: StyleOverrides;
    }; ret: Scene };
  "process_mining::oc_type_graph_svg": { args: {
    "graph": OcTypeGraph;
    "options"?: OcTypeGraphBuildOptions;
    "style"?: OcTypeGraphStyle;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::oc_type_graph_svg_from_layout": { args: {
    "graph": OcTypeGraph;
    "layout": Layout;
    "options"?: OcTypeGraphBuildOptions;
    "style"?: OcTypeGraphStyle;
    "overrides"?: StyleOverrides;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::ocdfg_layout": { args: {
    "ocdfg": OCDirectlyFollowsGraph;
    "options"?: OcdfgBuildOptions;
    }; ret: Layout };
  "process_mining::ocdfg_layout_request": { args: {
    "ocdfg": OCDirectlyFollowsGraph;
    "options"?: OcdfgBuildOptions;
    }; ret: ModelLayoutRequest };
  "process_mining::ocdfg_scene_from_layout": { args: {
    "ocdfg": OCDirectlyFollowsGraph;
    "layout": Layout;
    "options"?: OcdfgBuildOptions;
    "style"?: OcdfgStyle;
    "overrides"?: StyleOverrides;
    }; ret: Scene };
  "process_mining::ocdfg_svg": { args: {
    "ocdfg": OCDirectlyFollowsGraph;
    "options"?: OcdfgBuildOptions;
    "style"?: OcdfgStyle;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::ocdfg_svg_from_layout": { args: {
    "ocdfg": OCDirectlyFollowsGraph;
    "layout": Layout;
    "options"?: OcdfgBuildOptions;
    "style"?: OcdfgStyle;
    "overrides"?: StyleOverrides;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::ocel_type_stats": { args: {
    "ocel": SlimLinkedOCELHandle;
    }; ret: OCELTypeStats };
  "process_mining::ocpn_layout": { args: {
    "ocpn": ObjectCentricPetriNetJson;
    "options"?: OcpnBuildOptions;
    }; ret: Layout };
  "process_mining::ocpn_layout_request": { args: {
    "ocpn": ObjectCentricPetriNetJson;
    "options"?: OcpnBuildOptions;
    }; ret: ModelLayoutRequest };
  "process_mining::ocpn_scene_from_layout": { args: {
    "ocpn": ObjectCentricPetriNetJson;
    "layout": Layout;
    "options"?: OcpnBuildOptions;
    "style"?: OcpnStyle;
    "overrides"?: StyleOverrides;
    }; ret: Scene };
  "process_mining::ocpn_svg": { args: {
    "ocpn": ObjectCentricPetriNetJson;
    "options"?: OcpnBuildOptions;
    "style"?: OcpnStyle;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::ocpn_svg_from_layout": { args: {
    "ocpn": ObjectCentricPetriNetJson;
    "layout": Layout;
    "options"?: OcpnBuildOptions;
    "style"?: OcpnStyle;
    "overrides"?: StyleOverrides;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::partial_order_layout": { args: {
    "trace": PartialOrderTrace;
    "options"?: PartialOrderBuildOptions;
    }; ret: Layout };
  "process_mining::partial_order_layout_request": { args: {
    "trace": PartialOrderTrace;
    "options"?: PartialOrderBuildOptions;
    }; ret: ModelLayoutRequest };
  "process_mining::partial_order_scene_from_layout": { args: {
    "trace": PartialOrderTrace;
    "layout": Layout;
    "options"?: PartialOrderBuildOptions;
    "style"?: PartialOrderStyle;
    "overrides"?: StyleOverrides;
    }; ret: Scene };
  "process_mining::partial_order_svg": { args: {
    "trace": PartialOrderTrace;
    "options"?: PartialOrderBuildOptions;
    "style"?: PartialOrderStyle;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::partial_order_svg_from_layout": { args: {
    "trace": PartialOrderTrace;
    "layout": Layout;
    "options"?: PartialOrderBuildOptions;
    "style"?: PartialOrderStyle;
    "overrides"?: StyleOverrides;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::path_schema_connections": { args: {
    "ocel": SlimLinkedOCELHandle;
    "schema": ResolvedPathSchema;
    "params"?: PathConnectionParams;
    }; ret: PathSchemaConnections };
  "process_mining::path_schema_enumerate": { args: {
    "ocel": SlimLinkedOCELHandle;
    "source": TypeRef;
    "target"?: Nullable_TypeRef;
    "max_length": number;
    "allow_cycles"?: boolean;
    "allowed_types"?: Nullable_Array_of_TypeRef;
    "max_schemas"?: number;
    }; ret: PathSchemaEnumeration };
  "process_mining::petri_net_layout": { args: {
    "net": AcceptingPetriNet;
    "options"?: PetriBuildOptions;
    }; ret: Layout };
  "process_mining::petri_net_layout_request": { args: {
    "net": AcceptingPetriNet;
    "options"?: PetriBuildOptions;
    }; ret: ModelLayoutRequest };
  "process_mining::petri_net_scene_from_layout": { args: {
    "net": AcceptingPetriNet;
    "layout": Layout;
    "options"?: PetriBuildOptions;
    "style"?: PetriStyle;
    "overrides"?: StyleOverrides;
    }; ret: Scene };
  "process_mining::petri_net_svg": { args: {
    "net": AcceptingPetriNet;
    "options"?: PetriBuildOptions;
    "style"?: PetriStyle;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::petri_net_svg_from_layout": { args: {
    "net": AcceptingPetriNet;
    "layout": Layout;
    "options"?: PetriBuildOptions;
    "style"?: PetriStyle;
    "overrides"?: StyleOverrides;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::process_tree_layout": { args: {
    "tree": ProcessTree;
    "options"?: ProcessTreeBuildOptions;
    }; ret: Layout };
  "process_mining::process_tree_layout_request": { args: {
    "tree": ProcessTree;
    "options"?: ProcessTreeBuildOptions;
    }; ret: ModelLayoutRequest };
  "process_mining::process_tree_scene_from_layout": { args: {
    "tree": ProcessTree;
    "layout": Layout;
    "options"?: ProcessTreeBuildOptions;
    "style"?: ProcessTreeStyle;
    "overrides"?: StyleOverrides;
    }; ret: Scene };
  "process_mining::process_tree_svg": { args: {
    "tree": ProcessTree;
    "options"?: ProcessTreeBuildOptions;
    "style"?: ProcessTreeStyle;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::process_tree_svg_from_layout": { args: {
    "tree": ProcessTree;
    "layout": Layout;
    "options"?: ProcessTreeBuildOptions;
    "style"?: ProcessTreeStyle;
    "overrides"?: StyleOverrides;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::project_oc_arcs": { args: {
    "arcs": OCDeclareArc[];
    "activities": string[];
    "reduction": OCDeclareReductionMode;
    }; ret: OCDeclareArc[] };
  "process_mining::reduce_oc_arcs": { args: {
    "arcs": OCDeclareArc[];
    "lossless": boolean;
    }; ret: OCDeclareArc[] };
  "process_mining::reflow": { args: {
    "ocel": SlimLinkedOCELHandle;
    "options"?: ReflowOptions;
    "output_id"?: output_id;
    }; ret: ReflowResultHandle };
  "process_mining::reflow_annotated_ocpn": { args: {
    "ocel": SlimLinkedOCELHandle;
    "result": ReflowResultHandle;
    "options"?: AnnotatedOcpnOptions;
    "output_id"?: output_id;
    }; ret: AnnotatedOcpnHandle };
  "process_mining::reflow_annotated_ocpn_drawing": { args: {
    "model": AnnotatedOcpnHandle;
    }; ret: AnnotatedOcpnDrawing };
  "process_mining::reflow_annotated_ocpn_net": { args: {
    "model": AnnotatedOcpnHandle;
    "output_id"?: output_id;
    }; ret: ObjectCentricPetriNetHandle };
  "process_mining::reflow_annotated_ocpn_svg": { args: {
    "model": AnnotatedOcpnHandle;
    "style"?: OcpnStyle;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::reflow_cells": { args: {
    "result": ReflowResultHandle;
    }; ret: ReflowSummary };
  "process_mining::reflow_flow_log": { args: {
    "ocel": SlimLinkedOCELHandle;
    "result": ReflowResultHandle;
    "output_id"?: output_id;
    }; ret: SlimLinkedOCELHandle };
  "process_mining::reflow_flow_projection": { args: {
    "ocel": SlimLinkedOCELHandle;
    "output_id"?: output_id;
    }; ret: SlimLinkedOCELHandle };
  "process_mining::reflow_from_tagged": { args: {
    "ocel": SlimLinkedOCELHandle;
    "options"?: ReflowOptions;
    "output_id"?: output_id;
    }; ret: ReflowResultHandle };
  "process_mining::reflow_full_projection": { args: {
    "ocel": SlimLinkedOCELHandle;
    "output_id"?: output_id;
    }; ret: SlimLinkedOCELHandle };
  "process_mining::reflow_tag": { args: {
    "ocel": SlimLinkedOCELHandle;
    "result": ReflowResultHandle;
    "output_id"?: output_id;
    }; ret: SlimLinkedOCELHandle };
  "process_mining::reflow_untag": { args: {
    "ocel": SlimLinkedOCELHandle;
    "output_id"?: output_id;
    }; ret: SlimLinkedOCELHandle };
  "process_mining::reflow_with_flow_layer": { args: {
    "result": ReflowResultHandle;
    "flow": ReflowCellRef[];
    "output_id"?: output_id;
    }; ret: ReflowResultHandle };
  "process_mining::render_scene_svg": { args: {
    "scene": Scene;
    "palette"?: Nullable_Palette;
    }; ret: string };
  "process_mining::reroute_graph": { args: {
    "request": LayoutRequest;
    "positions"?: Point[];
    }; ret: Layout };
}

export type BindingId = keyof Bindings;

/** Typed dispatch. Runtime decodes the binding's Vec<u8> JSON; types are compile-time only.
 *  `opts.outputName` deterministically names a minted result handle (pipeline intermediates). */
export type CallBinding = <K extends BindingId>(id: K, args: Bindings[K]["args"], opts?: { outputName?: string }) => Promise<Bindings[K]["ret"]>;

/** The untyped dispatch each transport implements once (http fetch / tauri invoke / wasm direct);
 *  supplied by the host app, which is what keeps this file transport-agnostic. */
export type BindingTransport = (id: BindingId, args: unknown, opts?: { outputName?: string }) => Promise<unknown>;

/** Put the generated types back on top of a host-supplied transport. */
export function createBindingClient(transport: BindingTransport): CallBinding {
  return <K extends BindingId>(id: K, args: Bindings[K]["args"], opts?: { outputName?: string }) =>
    transport(id, args, opts) as Promise<Bindings[K]["ret"]>;
}

/** Distinct return-type titles, keyed for rename-safe reference from viewer `accepts` predicates. */
export const RETURN_TYPES = {
  "AcceptingPetriNet": "AcceptingPetriNet",
  "ActivityStatistics": "ActivityStatistics",
  "AggregatedEventTimestamps": "AggregatedEventTimestamps",
  "AlignmentResult": "AlignmentResult",
  "AnnotatedOcpn": "AnnotatedOcpn",
  "AnnotatedOcpnDrawing": "AnnotatedOcpnDrawing",
  "Array_of_ElementSearchHit": "Array_of_ElementSearchHit",
  "Array_of_EventIndex": "Array_of_EventIndex",
  "Array_of_OCDeclareArc": "Array_of_OCDeclareArc",
  "Array_of_ObjectIndex": "Array_of_ObjectIndex",
  "Array_of_PathSchemaInfo": "Array_of_PathSchemaInfo",
  "Array_of_ProcessVariant": "Array_of_ProcessVariant",
  "Array_of_Tuple_of_Array_of_string_and_uint": "Array_of_Tuple_of_Array_of_string_and_uint",
  "Array_of_Tuple_of_DateTime_and_OCELAttributeValue": "Array_of_Tuple_of_DateTime_and_OCELAttributeValue",
  "Array_of_Tuple_of_Tuple_of_string_and_string_and_uint": "Array_of_Tuple_of_Tuple_of_string_and_string_and_uint",
  "Array_of_Tuple_of_string_and_EventIndex": "Array_of_Tuple_of_string_and_EventIndex",
  "Array_of_Tuple_of_string_and_ObjectIndex": "Array_of_Tuple_of_string_and_ObjectIndex",
  "Array_of_Tuple_of_string_and_int64": "Array_of_Tuple_of_string_and_int64",
  "Array_of_Tuple_of_string_and_int64_and_string": "Array_of_Tuple_of_string_and_int64_and_string",
  "Array_of_Tuple_of_string_and_string_and_int64": "Array_of_Tuple_of_string_and_string_and_int64",
  "Array_of_ValidationError": "Array_of_ValidationError",
  "Array_of_VariantAlignmentResult": "Array_of_VariantAlignmentResult",
  "Array_of_double": "Array_of_double",
  "Array_of_string": "Array_of_string",
  "AutoDiscoverConstraintsResponse": "AutoDiscoverConstraintsResponse",
  "BinnedEdgeDurationStats": "BinnedEdgeDurationStats",
  "CompiledOcel": "CompiledOcel",
  "DateTime": "DateTime",
  "DirectlyFollowsGraph": "DirectlyFollowsGraph",
  "DottedChartData": "DottedChartData",
  "EscapingEdgesOptions": "EscapingEdgesOptions",
  "EscapingEdgesPrecision": "EscapingEdgesPrecision",
  "EvalPageResponse": "EvalPageResponse",
  "EvaluateBoxTreeResult": "EvaluateBoxTreeResult",
  "EvaluateBoxTreeSummary": "EvaluateBoxTreeSummary",
  "EventIndex": "EventIndex",
  "EventLog": "EventLog",
  "ExtractionCatalog": "ExtractionCatalog",
  "ExtractionReport": "ExtractionReport",
  "FitnessResult": "FitnessResult",
  "InductiveMiner": "InductiveMiner",
  "Layout": "Layout",
  "Map_of_Map_of_ObjectInvolvementCounts": "Map_of_Map_of_ObjectInvolvementCounts",
  "ModelLayoutRequest": "ModelLayoutRequest",
  "Nullable_Array_of_string": "Nullable_Array_of_string",
  "Nullable_ElementRelations": "Nullable_ElementRelations",
  "Nullable_EventIndex": "Nullable_EventIndex",
  "Nullable_EventWithIndex": "Nullable_EventWithIndex",
  "Nullable_OCELAttributeValue": "Nullable_OCELAttributeValue",
  "Nullable_OCELGraph": "Nullable_OCELGraph",
  "Nullable_OCELType": "Nullable_OCELType",
  "Nullable_ObjectIndex": "Nullable_ObjectIndex",
  "Nullable_ObjectWithIndex": "Nullable_ObjectWithIndex",
  "Nullable_PathSchemaDetail": "Nullable_PathSchemaDetail",
  "OCDirectlyFollowsGraph": "OCDirectlyFollowsGraph",
  "OCEL": "OCEL",
  "OCELAppendSummary": "OCELAppendSummary",
  "OCELEvent": "OCELEvent",
  "OCELInfo": "OCELInfo",
  "OCELObject": "OCELObject",
  "OCELTypeStats": "OCELTypeStats",
  "ObjectAttributeChanges": "ObjectAttributeChanges",
  "ObjectCentricPetriNet": "ObjectCentricPetriNet",
  "ObjectCentricPetriNetJson": "ObjectCentricPetriNetJson",
  "ObjectIndex": "ObjectIndex",
  "OcTypeGraph": "OcTypeGraph",
  "OcelAttributeStats": "OcelAttributeStats",
  "PathSchemaConnections": "PathSchemaConnections",
  "PathSchemaDiscovery": "PathSchemaDiscovery",
  "PathSchemaEnumeration": "PathSchemaEnumeration",
  "PathSchemaResult": "PathSchemaResult",
  "PathTypeGraph": "PathTypeGraph",
  "ProcessTree": "ProcessTree",
  "ReflowResult": "ReflowResult",
  "ReflowSummary": "ReflowSummary",
  "SampleIds": "SampleIds",
  "Scene": "Scene",
  "SlimLinkedOCEL": "SlimLinkedOCEL",
  "TablePreview": "TablePreview",
  "boolean": "boolean",
  "double": "double",
  "null": "null",
  "string": "string",
  "uint": "uint",
  "uint64": "uint64",
} as const;

/** Every value a binding's return type can be matched on by the viewer registry. */
export type ReturnTypeTitle = (typeof RETURN_TYPES)[keyof typeof RETURN_TYPES];

/** Return-type title -> decoded payload type, so a viewer registration can pin its per-title
 *  transform/component to the actual binding payload shape instead of trusting the title string. */
export interface ReturnTypeShape {
  "AcceptingPetriNet": AcceptingPetriNet;
  "ActivityStatistics": ActivityStatistics;
  "AggregatedEventTimestamps": AggregatedEventTimestamps;
  "AlignmentResult": AlignmentResult;
  "AnnotatedOcpn": AnnotatedOcpnHandle;
  "AnnotatedOcpnDrawing": AnnotatedOcpnDrawing;
  "Array_of_ElementSearchHit": ElementSearchHit[];
  "Array_of_EventIndex": number[];
  "Array_of_OCDeclareArc": OCDeclareArc[];
  "Array_of_ObjectIndex": number[];
  "Array_of_PathSchemaInfo": PathSchemaInfo[];
  "Array_of_ProcessVariant": ProcessVariant[];
  "Array_of_Tuple_of_Array_of_string_and_uint": [string[], number][];
  "Array_of_Tuple_of_DateTime_and_OCELAttributeValue": [string, OCELAttributeValue][];
  "Array_of_Tuple_of_Tuple_of_string_and_string_and_uint": [[string, string], number][];
  "Array_of_Tuple_of_string_and_EventIndex": [string, number][];
  "Array_of_Tuple_of_string_and_ObjectIndex": [string, number][];
  "Array_of_Tuple_of_string_and_int64": [string, number][];
  "Array_of_Tuple_of_string_and_int64_and_string": [string, number, string][];
  "Array_of_Tuple_of_string_and_string_and_int64": [string, string, number][];
  "Array_of_ValidationError": ValidationError[];
  "Array_of_VariantAlignmentResult": VariantAlignmentResult[];
  "Array_of_double": number[];
  "Array_of_string": string[];
  "AutoDiscoverConstraintsResponse": AutoDiscoverConstraintsResponse;
  "BinnedEdgeDurationStats": BinnedEdgeDurationStats;
  "CompiledOcel": CompiledOcel;
  "DateTime": string;
  "DirectlyFollowsGraph": DirectlyFollowsGraph;
  "DottedChartData": DottedChartData;
  "EscapingEdgesOptions": EscapingEdgesOptions;
  "EscapingEdgesPrecision": EscapingEdgesPrecision;
  "EvalPageResponse": EvalPageResponse;
  "EvaluateBoxTreeResult": EvaluateBoxTreeResultHandle;
  "EvaluateBoxTreeSummary": EvaluateBoxTreeSummary;
  "EventIndex": number;
  "EventLog": EventLogHandle;
  "ExtractionCatalog": ExtractionCatalog;
  "ExtractionReport": ExtractionReport;
  "FitnessResult": FitnessResult;
  "InductiveMiner": InductiveMiner;
  "Layout": Layout;
  "Map_of_Map_of_ObjectInvolvementCounts": Map_of_Map_of_ObjectInvolvementCounts;
  "ModelLayoutRequest": ModelLayoutRequest;
  "Nullable_Array_of_string": Nullable_Array_of_string;
  "Nullable_ElementRelations": Nullable_ElementRelations;
  "Nullable_EventIndex": Nullable_EventIndex;
  "Nullable_EventWithIndex": Nullable_EventWithIndex;
  "Nullable_OCELAttributeValue": Nullable_OCELAttributeValue;
  "Nullable_OCELGraph": Nullable_OCELGraph;
  "Nullable_OCELType": Nullable_OCELType;
  "Nullable_ObjectIndex": Nullable_ObjectIndex;
  "Nullable_ObjectWithIndex": Nullable_ObjectWithIndex;
  "Nullable_PathSchemaDetail": Nullable_PathSchemaDetail;
  "OCDirectlyFollowsGraph": OCDirectlyFollowsGraph;
  "OCEL": OCELHandle;
  "OCELAppendSummary": OCELAppendSummary;
  "OCELEvent": OCELEvent;
  "OCELInfo": OCELInfo;
  "OCELObject": OCELObject;
  "OCELTypeStats": OCELTypeStats;
  "ObjectAttributeChanges": ObjectAttributeChanges;
  "ObjectCentricPetriNet": ObjectCentricPetriNetHandle;
  "ObjectCentricPetriNetJson": ObjectCentricPetriNetJson;
  "ObjectIndex": number;
  "OcTypeGraph": OcTypeGraph;
  "OcelAttributeStats": OcelAttributeStats;
  "PathSchemaConnections": PathSchemaConnections;
  "PathSchemaDiscovery": PathSchemaDiscovery;
  "PathSchemaEnumeration": PathSchemaEnumeration;
  "PathSchemaResult": PathSchemaResult;
  "PathTypeGraph": PathTypeGraph;
  "ProcessTree": ProcessTree;
  "ReflowResult": ReflowResultHandle;
  "ReflowSummary": ReflowSummary;
  "SampleIds": SampleIds;
  "Scene": Scene;
  "SlimLinkedOCEL": SlimLinkedOCELHandle;
  "TablePreview": TablePreview;
  "boolean": boolean;
  "double": number;
  "null": null;
  "string": string;
  "uint": number;
  "uint64": number;
}

/** Each binding's return-type title (null when the return type is unnamed, e.g. a tuple/primitive). */
export const BINDING_RETURN_TYPE: Record<BindingId, ReturnTypeTitle | null> = {
  "app_bindings::app_ping": "string",
  "app_bindings::check_constraints_box": "EvaluateBoxTreeResult",
  "app_bindings::create_db_query": "string",
  "app_bindings::discover_constraints": "AutoDiscoverConstraintsResponse",
  "app_bindings::eval_results_page": "EvalPageResponse",
  "app_bindings::eval_summary": "EvaluateBoxTreeSummary",
  "app_bindings::export_filter_box": "SlimLinkedOCEL",
  "app_bindings::oc_declare_activity_statistics": "ActivityStatistics",
  "app_bindings::oc_declare_discover": "Array_of_OCDeclareArc",
  "app_bindings::oc_declare_edge_statistics": "BinnedEdgeDurationStats",
  "app_bindings::oc_declare_evaluate_arcs": "Array_of_double",
  "app_bindings::oc_declare_project_arcs": "Array_of_OCDeclareArc",
  "app_bindings::oc_declare_template_string": "string",
  "app_bindings::ocel_attribute_stats": "OcelAttributeStats",
  "app_bindings::ocel_element_relations": "Nullable_ElementRelations",
  "app_bindings::ocel_get_event": "Nullable_EventWithIndex",
  "app_bindings::ocel_get_object": "Nullable_ObjectWithIndex",
  "app_bindings::ocel_graph": "Nullable_OCELGraph",
  "app_bindings::ocel_info": "OCELInfo",
  "app_bindings::ocel_sample_ids": "SampleIds",
  "app_bindings::ocel_search_elements": "Array_of_ElementSearchHit",
  "app_bindings::ocel_stats": "OCELTypeStats",
  "app_bindings::ocpq_path_schema_detail": "Nullable_PathSchemaDetail",
  "app_bindings::ocpq_path_schema_discover": "PathSchemaResult",
  "app_bindings::ocpq_path_schema_enumerate": "Array_of_PathSchemaInfo",
  "app_bindings::ocpq_path_schema_type_graph": "PathTypeGraph",
  "process_mining::add_init_exit_events_to_ocel": "OCEL",
  "process_mining::align_trace": "AlignmentResult",
  "process_mining::align_variants": "Array_of_VariantAlignmentResult",
  "process_mining::compute_fitness": "FitnessResult",
  "process_mining::conversion_rate": "double",
  "process_mining::dfg_layout": "Layout",
  "process_mining::dfg_layout_request": "ModelLayoutRequest",
  "process_mining::dfg_scene_from_layout": "Scene",
  "process_mining::dfg_svg": "string",
  "process_mining::dfg_svg_from_layout": "string",
  "process_mining::discover_alphappp_net": "AcceptingPetriNet",
  "process_mining::discover_dfg": "DirectlyFollowsGraph",
  "process_mining::discover_inductive_net": "AcceptingPetriNet",
  "process_mining::discover_inductive_tree": "ProcessTree",
  "process_mining::discover_oc_declare": "Array_of_OCDeclareArc",
  "process_mining::discover_ocdfg": "OCDirectlyFollowsGraph",
  "process_mining::discover_ocpn": "ObjectCentricPetriNetJson",
  "process_mining::discover_path_schemas": "PathSchemaDiscovery",
  "process_mining::escaping_edges_options": "EscapingEdgesOptions",
  "process_mining::escaping_edges_precision": "EscapingEdgesPrecision",
  "process_mining::escaping_edges_precision_from_alignments": "EscapingEdgesPrecision",
  "process_mining::event_object_type_counts": "Array_of_Tuple_of_string_and_string_and_int64",
  "process_mining::event_timestamp_histogram": "AggregatedEventTimestamps",
  "process_mining::extraction_column_domain": "Array_of_string",
  "process_mining::extraction_column_domain_items": "Array_of_string",
  "process_mining::extraction_compile": "CompiledOcel",
  "process_mining::extraction_connection_kinds": "Array_of_string",
  "process_mining::extraction_discover_catalog": "ExtractionCatalog",
  "process_mining::extraction_discover_catalog_items": "ExtractionCatalog",
  "process_mining::extraction_run": "ExtractionReport",
  "process_mining::extraction_run_items": "SlimLinkedOCEL",
  "process_mining::extraction_table_preview": "TablePreview",
  "process_mining::extraction_table_preview_items": "TablePreview",
  "process_mining::extraction_validate": "Array_of_ValidationError",
  "process_mining::flatten_ocel_on": "EventLog",
  "process_mining::get_dfg_of_object_type": "Array_of_Tuple_of_Tuple_of_string_and_string_and_uint",
  "process_mining::get_dotted_chart": "DottedChartData",
  "process_mining::get_object_attribute_changes": "ObjectAttributeChanges",
  "process_mining::get_projection_activities": "Array_of_string",
  "process_mining::get_top_n_variants": "Array_of_ProcessVariant",
  "process_mining::get_variants": "Array_of_ProcessVariant",
  "process_mining::get_variants_of_object_type": "Array_of_Tuple_of_Array_of_string_and_uint",
  "process_mining::inductive_miner_options": "InductiveMiner",
  "process_mining::layout_graph": "Layout",
  "process_mining::layout_tree": "Layout",
  "process_mining::locel_add_e2o": "boolean",
  "process_mining::locel_add_event": "EventIndex",
  "process_mining::locel_add_event_type": "null",
  "process_mining::locel_add_o2o": "boolean",
  "process_mining::locel_add_object": "ObjectIndex",
  "process_mining::locel_add_object_attribute_value": "null",
  "process_mining::locel_add_object_type": "null",
  "process_mining::locel_append_batch": "OCELAppendSummary",
  "process_mining::locel_delete_e2o": "boolean",
  "process_mining::locel_delete_o2o": "boolean",
  "process_mining::locel_get_e2o": "Array_of_Tuple_of_string_and_ObjectIndex",
  "process_mining::locel_get_e2o_rev": "Array_of_Tuple_of_string_and_EventIndex",
  "process_mining::locel_get_e2o_rev_ids": "Nullable_Array_of_string",
  "process_mining::locel_get_ev_attr_val": "Nullable_OCELAttributeValue",
  "process_mining::locel_get_ev_by_id": "Nullable_EventIndex",
  "process_mining::locel_get_ev_id": "string",
  "process_mining::locel_get_ev_ids_of_type": "Array_of_string",
  "process_mining::locel_get_ev_time": "DateTime",
  "process_mining::locel_get_ev_type": "Nullable_OCELType",
  "process_mining::locel_get_ev_type_of": "string",
  "process_mining::locel_get_ev_types": "Array_of_string",
  "process_mining::locel_get_evs_of_type": "Array_of_EventIndex",
  "process_mining::locel_get_full_ev": "OCELEvent",
  "process_mining::locel_get_full_ob": "OCELObject",
  "process_mining::locel_get_o2o": "Array_of_Tuple_of_string_and_ObjectIndex",
  "process_mining::locel_get_o2o_rev": "Array_of_Tuple_of_string_and_ObjectIndex",
  "process_mining::locel_get_ob_activity_trace": "Array_of_string",
  "process_mining::locel_get_ob_attr_vals": "Array_of_Tuple_of_DateTime_and_OCELAttributeValue",
  "process_mining::locel_get_ob_by_id": "Nullable_ObjectIndex",
  "process_mining::locel_get_ob_id": "string",
  "process_mining::locel_get_ob_ids_of_type": "Array_of_string",
  "process_mining::locel_get_ob_type": "Nullable_OCELType",
  "process_mining::locel_get_ob_type_of": "string",
  "process_mining::locel_get_ob_types": "Array_of_string",
  "process_mining::locel_get_obs_of_type": "Array_of_ObjectIndex",
  "process_mining::locel_new": "SlimLinkedOCEL",
  "process_mining::num_cases": "uint64",
  "process_mining::num_events": "uint",
  "process_mining::num_objects": "uint",
  "process_mining::num_variants": "uint",
  "process_mining::oc_declare_conformance": "double",
  "process_mining::oc_declare_involvements": "Map_of_Map_of_ObjectInvolvementCounts",
  "process_mining::oc_declare_layout": "Layout",
  "process_mining::oc_declare_layout_request": "ModelLayoutRequest",
  "process_mining::oc_declare_scene_from_layout": "Scene",
  "process_mining::oc_declare_svg": "string",
  "process_mining::oc_declare_svg_from_layout": "string",
  "process_mining::oc_perf_sojourn_per_event": "Array_of_Tuple_of_string_and_int64",
  "process_mining::oc_perf_sync_per_event": "Array_of_Tuple_of_string_and_int64_and_string",
  "process_mining::oc_type_graph_from_ocel": "OcTypeGraph",
  "process_mining::oc_type_graph_layout": "Layout",
  "process_mining::oc_type_graph_layout_request": "ModelLayoutRequest",
  "process_mining::oc_type_graph_scene_from_layout": "Scene",
  "process_mining::oc_type_graph_svg": "string",
  "process_mining::oc_type_graph_svg_from_layout": "string",
  "process_mining::ocdfg_layout": "Layout",
  "process_mining::ocdfg_layout_request": "ModelLayoutRequest",
  "process_mining::ocdfg_scene_from_layout": "Scene",
  "process_mining::ocdfg_svg": "string",
  "process_mining::ocdfg_svg_from_layout": "string",
  "process_mining::ocel_type_stats": "OCELTypeStats",
  "process_mining::ocpn_layout": "Layout",
  "process_mining::ocpn_layout_request": "ModelLayoutRequest",
  "process_mining::ocpn_scene_from_layout": "Scene",
  "process_mining::ocpn_svg": "string",
  "process_mining::ocpn_svg_from_layout": "string",
  "process_mining::partial_order_layout": "Layout",
  "process_mining::partial_order_layout_request": "ModelLayoutRequest",
  "process_mining::partial_order_scene_from_layout": "Scene",
  "process_mining::partial_order_svg": "string",
  "process_mining::partial_order_svg_from_layout": "string",
  "process_mining::path_schema_connections": "PathSchemaConnections",
  "process_mining::path_schema_enumerate": "PathSchemaEnumeration",
  "process_mining::petri_net_layout": "Layout",
  "process_mining::petri_net_layout_request": "ModelLayoutRequest",
  "process_mining::petri_net_scene_from_layout": "Scene",
  "process_mining::petri_net_svg": "string",
  "process_mining::petri_net_svg_from_layout": "string",
  "process_mining::process_tree_layout": "Layout",
  "process_mining::process_tree_layout_request": "ModelLayoutRequest",
  "process_mining::process_tree_scene_from_layout": "Scene",
  "process_mining::process_tree_svg": "string",
  "process_mining::process_tree_svg_from_layout": "string",
  "process_mining::project_oc_arcs": "Array_of_OCDeclareArc",
  "process_mining::reduce_oc_arcs": "Array_of_OCDeclareArc",
  "process_mining::reflow": "ReflowResult",
  "process_mining::reflow_annotated_ocpn": "AnnotatedOcpn",
  "process_mining::reflow_annotated_ocpn_drawing": "AnnotatedOcpnDrawing",
  "process_mining::reflow_annotated_ocpn_net": "ObjectCentricPetriNet",
  "process_mining::reflow_annotated_ocpn_svg": "string",
  "process_mining::reflow_cells": "ReflowSummary",
  "process_mining::reflow_flow_log": "SlimLinkedOCEL",
  "process_mining::reflow_flow_projection": "SlimLinkedOCEL",
  "process_mining::reflow_from_tagged": "ReflowResult",
  "process_mining::reflow_full_projection": "SlimLinkedOCEL",
  "process_mining::reflow_tag": "SlimLinkedOCEL",
  "process_mining::reflow_untag": "SlimLinkedOCEL",
  "process_mining::reflow_with_flow_layer": "ReflowResult",
  "process_mining::render_scene_svg": "string",
  "process_mining::reroute_graph": "Layout",
};
