#!/bin/bash

# Define your variables
CONTAINER_NAME="postgres_container"
DB_NAME="evcharging"
DB_USER="root"
OUTPUT_FILE="/Users/diogosousa/dev/evcharging/src/main/resources/extract/all_tables.json"

# List of tables to export
tables=("vehicle" "battery" "charging_station" "experience" "house" "request" "solar_panel")

# Build a SQL command to aggregate all tables into one JSON object
sql="SELECT jsonb_object_agg(table_name, data) FROM ("

for i in "${!tables[@]}"; do
  table="${tables[$i]}"
  sql+="SELECT '$table' AS table_name, jsonb_agg(t) AS data FROM $table t"
  if [ "$i" -lt "$((${#tables[@]} - 1))" ]; then
    sql+=" UNION ALL "
  fi
done

sql+=") AS combined;"

# Run the SQL and export to file
echo "Exporting all tables into a single JSON file..."
docker exec -i $CONTAINER_NAME \
  psql -U $DB_USER -d $DB_NAME \
  -c "$sql" \
  -t -A > "$OUTPUT_FILE"

echo "✅ Combined export completed! Saved to $OUTPUT_FILE"
