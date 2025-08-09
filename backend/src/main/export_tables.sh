#!/bin/bash

# Define your variables
CONTAINER_NAME="postgres_container"
DB_NAME="evcharging"
DB_USER="root"

# List of tables you want to export
tables=("vehicle" "battery" "charging_station" "experience" "house" "request" "solar_panel")

for table in "${tables[@]}"; do
  echo "Exporting table: $table..."
  docker exec -i $CONTAINER_NAME \
    psql -U $DB_USER -d $DB_NAME \
    -c "COPY (SELECT json_agg(t) FROM (SELECT * FROM $table) t) TO STDOUT;" > "/Users/diogosousa/dev/evcharging/src/main/resources/extract/${table}.json"
done

echo "✅ All exports completed!"

