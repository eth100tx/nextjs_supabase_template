# Data Dictionary & Assumptions

## Brokerages
- `brokerage_id`: internal UUID
- `license_number`: mock TREC ID
- Address is Austin‑area

## Agents
- Each agent belongs to a brokerage
- Contact info is mock

## Commission Types
- `tiers`: ordered tiers that apply to agent payout as a percent of **brokerage commission**.
  - Example tier object keys:
    - `up_to_cumulative_volume`: cumulative cap for this tier
    - OR `above_cumulative_volume`: for the overflow tier
    - `agent_share_percent_of_brokerage_commission`: integer percent (e.g., 60 = 60%)
- `flat_adjustment_per_transaction`: integer dollars applied after tiered payout per transaction.
- Plans are **only** assigned to Quiet Dog agents in `agent_commission_assignments.json`.

## Transactions
- Property fields include address (Travis County) and a light legal description.
- `trec` fragment contains:
  - `sales_price_total`, `cash_portion`, `financing_type`, `earnest_money`, `option_fee`,
    `title_company`, `hoa`, `seller_contribution`, `close_date`
- `listing_agreement` fragment contains:
  - `listing_start`, `listing_end`, `exclusive_right_to_sell`,
    `original_list_price`, `listing_commission_percent`, `buyer_broker_offer_percent`
- Commission amounts in each side are computed as `price * percent` and represent the **brokerage** commissions.
- Your payout engine can join transactions to Quiet Dog agents, look up the assigned plan, compute cumulative YTD price per agent, and then apply graduated shares + flat adjustments.
