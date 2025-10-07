#!/bin/bash

KAFKA_CLI_PATH="/Users/charu/Downloads/kafka_2.13-3.9.1/bin/kafka-topics.sh"
KAFKA_BROKER="localhost:9092"

TOPICS=(
  "auth.user.account.created"
  "auth.developer.account.created"
  "auth.user.account.deletion.requested"
  "auth.developer.account.deletion.requested"
  "auth.user.profile.updated"
  "auth.user.updated"
  "auth.user.deleted"
  "store.app.rating.submitted"
  "store.category.created"
  "store.category.updated"
  "mgmt.app.update.submitted"
  "mgmt.app.verification.submitted"
  "support.app.bug.reported"
)

for TOPIC in "${TOPICS[@]}"
do
  echo "Creating topic: $TOPIC"
  "$KAFKA_CLI_PATH" --create \
    --bootstrap-server "$KAFKA_BROKER" \
    --replication-factor 1 \
    --partitions 1 \
    --topic "$TOPIC"
done
