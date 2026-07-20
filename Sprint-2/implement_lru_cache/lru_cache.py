class Node:
    def __init__(self, key=None, value=None):
        self.key = key
        self.value = value
        self.next = None
        self.previous = None


class LruCache:
    def __init__(self, limit):
        if limit <= 0:
            raise ValueError("limit must be positive")

        self.limit = limit
        self.entries = {}

        # Sentinel nodes bound the list so add/remove never special-case
        # empty lists or the ends of the list.
        self.head = Node()
        self.tail = Node()
        self.head.next = self.tail
        self.tail.previous = self.head

    def get(self, key):
        node = self.entries.get(key)
        if node is None:
            return None

        self._move_to_front(node)
        return node.value

    def set(self, key, value):
        node = self.entries.get(key)
        if node is not None:
            node.value = value
            self._move_to_front(node)
            return

        node = Node(key, value)
        self.entries[key] = node
        self._add_to_front(node)

        if len(self.entries) > self.limit:
            lru = self.tail.previous
            self._remove(lru)
            del self.entries[lru.key]

    def _move_to_front(self, node):
        self._remove(node)
        self._add_to_front(node)

    def _add_to_front(self, node):
        node.next = self.head.next
        node.previous = self.head
        self.head.next.previous = node
        self.head.next = node

    def _remove(self, node):
        node.previous.next = node.next
        node.next.previous = node.previous
