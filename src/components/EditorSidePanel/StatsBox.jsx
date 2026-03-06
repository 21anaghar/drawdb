import { useMemo } from "react";
import { Collapse } from "@douyinfe/semi-ui";
import {
  useDiagram,
  useAreas,
  useNotes,
  useTypes,
  useEnums,
} from "../../hooks";
import { useTranslation } from "react-i18next";
import { databases } from "../../data/databases";

function StatRow({ label, value }) {
  return (
    <div className="flex justify-between items-center py-1.5 text-sm">
      <span className="text-semi-grey-1">{label}</span>
      <span className="font-medium tabular-nums">{value}</span>
    </div>
  );
}

export default function StatsBox() {
  const { t } = useTranslation();
  const { tables, database, tablesCount, relationshipsCount } = useDiagram();
  const { areasCount } = useAreas();
  const { notesCount } = useNotes();
  const { typesCount } = useTypes();
  const { enumsCount } = useEnums();

  const totalFields = useMemo(
    () => tables.reduce((acc, table) => acc + table.fields.length, 0),
    [tables],
  );

  const totalIndices = useMemo(
    () => tables.reduce((acc, table) => acc + (table.indices?.length ?? 0), 0),
    [tables],
  );

  const dbConfig = databases[database];

  return (
    <Collapse lazyRender keepDOM={false} style={{ width: "100%" }}>
      <Collapse.Panel
        header={
          <div className="pe-3 select-none flex items-center gap-2">
            <i className="fa-solid fa-chart-simple text-semi-blue-5" />
            {t("stats")}
          </div>
        }
        itemKey="stats"
      >
        <div className="pb-1">
          <StatRow label={t("stats_tables")} value={tablesCount} />
          <StatRow label={t("stats_relationships")} value={relationshipsCount} />
          <StatRow label={t("stats_total_fields")} value={totalFields} />
          <StatRow label={t("stats_total_indices")} value={totalIndices} />
          <StatRow label={t("stats_areas")} value={areasCount} />
          <StatRow label={t("stats_notes")} value={notesCount} />
          {dbConfig?.hasTypes && (
            <StatRow label={t("stats_types")} value={typesCount} />
          )}
          {dbConfig?.hasEnums && (
            <StatRow label={t("stats_enums")} value={enumsCount} />
          )}
        </div>
      </Collapse.Panel>
    </Collapse>
  );
}
