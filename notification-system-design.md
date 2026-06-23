# Notification System Design
## Stage 1

## Approach

To solve this problem, I fetched notifications from the provided Notifications API and ranked them based on importance.

I assigned the following priorities:

* Placement = Highest Priority
* Result = Medium Priority
* Event = Lowest Priority

First, all unread notifications are collected. Then they are sorted based on priority. If two notifications have the same priority, the latest notification is shown first using the timestamp.

After sorting, only the top 10 notifications are displayed in the Priority Inbox.

## Example Priority Order

1. Placement
2. Result
3. Event

This means a Placement notification will always appear before a Result or Event notification.

## Handling New Notifications

Whenever new notifications arrive, they are added to the list and the sorting process is applied again. This ensures that the Priority Inbox always contains the most important notifications.

## Time Complexity

* Filtering notifications: O(n)
* Sorting notifications: O(n log n)

Overall complexity: O(n log n)

## Technologies Used

* React
* JavaScript
* Axios
* Affordmed Notifications API
