import { useEffect, useRef, useState } from "react";
import "./App.css";
import { supabase } from "./supabase";
import Auth from "./Auth";

const THEMES = {
  purple: "#6366f1",
  red: "#ef4444",
  yellow: "#eab308",
  orange: "#f97316",
  green: "#22c55e",
  blue: "#3b82f6",
};

const BANNED_WORDS = [
  "fuck",
  "bitch",
  "suck",
  "ass ",
  "shit",
  "sex",
  "cunt",
  "cock",
  "arse",
  "dick",
  "damn",
  "hell ",
  "god",
  "nigga",
  "dammit",
  "pussy",
  "vagina",
  "penis",
  "pp ",
  "moan",
  "jesus",
  "sin",
  "prick",
  "gay",
  "handjob",
   "kill",
   "balls",
];

const USER_STATUSES = {
  online: {
    label: "Online",
    emoji: "🟢",
  },
  touching_grass: {
    label: "Touching grass",
    emoji: "🌱",
  },
  sleeping: {
    label: "Sleeping",
    emoji: "😴",
  },
  dnd: {
    label: "Do Not Disturb",
    emoji: "🔕",
  },
  gaming: {
    label: "Gaming",
    emoji: "🎮",
  },
  studying: {
    label: "Studying",
    emoji: "📚",
  },
    ltm: {
    label: "Listening to music",
    emoji: "🎵",
  },
};

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  if (!session) {
    return <Auth />;
  }

  return <Chat user={session.user} />;
}

function SidebarSection({
  icon,
  title,
  open,
  onToggle,
  children,
}) {
  return (
    <section
      className={`sidebar-section ${
        open ? "open" : "collapsed"
      }`}
    >
      <button
        type="button"
        className="sidebar-section-header"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="sidebar-section-title">
          <span className="sidebar-section-icon">
            {icon}
          </span>

          <span>{title}</span>
        </span>

        <span className="sidebar-section-arrow">
          {open ? "▲" : "▼"}
        </span>
      </button>

      {open && (
        <div className="sidebar-section-content">
          {children}
        </div>
      )}
    </section>
  );
}

function Chat({ user }) {
  const CUSTOM_TAG_PERMISSIONS = {
    admin: [
      "b832f7f4-19d2-4b8a-ab38-bdb4c61ea161",
    ],

    dragon: [
      "47b9cc06-b92d-4143-b14c-627ce9408300",
    ],

    dodo_queen: [
      "c0c4ee29-9e7b-4a5f-a1b5-492e8e36114f",
    ],

    dirtbiker: [
      "a4838b24-b148-498e-911c-9fca7407937c",
    ],

    dinosaur: [
      "3f1e7bce-bcde-42fc-a943-1fe12abc5a92",
    ],

    link: [
      "cb0ff49d-c90a-4139-83c7-aae4ae9446dd",
    ],
    the_shark: [
      "6444c0c9-92b1-4549-afcc-35b1c0e6576a",
    ],
    DBS: [
      "d474fdd3-a99d-4687-aa77-1c4371357eed",
    ],
  };
const [currentTime, setCurrentTime] = useState(Date.now());

useEffect(() => {
  const timer = setInterval(() => {
    setCurrentTime(Date.now());
  }, 10000); // Update every 10 seconds

  return () => clearInterval(timer);
}, []);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [theme, setTheme] = useState("purple");
  const [darkMode, setDarkMode] = useState(false);
  const [themeError, setThemeError] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [contactSearch, setContactSearch] = useState("");
  const [contacts, setContacts] = useState([]);
  const [contactListSearch, setContactListSearch] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [contactInvites, setContactInvites] = useState([]);
  const[invitesOpen, setInvitesOpen] = useState(false);
  const [inviteError, setInviteError] = useState("");
  const [contactError, setContactError] = useState("");
  const [editingContactId, setEditingContactId] = useState(null);
  const [editingContactName, setEditingContactName] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [groupListSearch, setGroupListSearch] = useState("");
  const [groupName, setGroupName] = useState("");
  const [groupError, setGroupError] = useState("");
  const [groupMembers, setGroupMembers] = useState([]);
  const [showAddMembers, setShowAddMembers] = useState(false);
  const [memberError, setMemberError] = useState("");
  const [unreadCounts, setUnreadCounts] = useState({});
  const totalUnreadMessages = contacts.reduce(
  (total, contact) => {
    const contactId = contact.contact_id;
    return total + (unreadCounts[contactId] || 0);
  },
  0
);
  const [groupUnreadCounts, setGroupUnreadCounts] = useState({});
  const totalUnreadGroupMessages =
  Object.values(groupUnreadCounts).reduce(
    (total, count) => total + count,
    0
  );
  const messagesEndRef = useRef(null);
  const presenceChannelRef = useRef(null);
  const presenceReadyRef = useRef(false);
  const selectedContactRef = useRef(null);
  const selectedGroupRef = useRef(null);
  const [isTyping, setIsTyping] = useState(false);
  const [otherUserTyping, setOtherUserTyping] = useState(false);
  const typingTimeoutRef = useRef(null);
  const typingChannelRef = useRef(null);

  const [userStatus, setUserStatus] = useState("online");



  const [presenceUsers, setPresenceUsers] = useState({});
  const [showStatusPicker, setShowStatusPicker] =
    useState(false);
  const [userTag, setUserTag] =
    useState("just_chatting");
  const [showTagPicker, setShowTagPicker] =
    useState(false);
  const [profileTags, setProfileTags] = useState({});

  // Sidebar collapsible sections
  const [profileOpen, setProfileOpen] = useState(false);
  const [usernameEditorOpen, setUsernameEditorOpen] =
    useState(false);
  const [settingsOpen, setSettingsOpen] =
    useState(false);
  const [addContactOpen, setAddContactOpen] =
    useState(false);
  const [contactsOpen, setContactsOpen] =
    useState(false);
  const [groupsOpen, setGroupsOpen] =
    useState(false);
  const [groupMembersOpen, setGroupMembersOpen] =
    useState(false);
  const [createGroupOpen, setCreateGroupOpen] =
    useState(false);

  console.log("CURRENT USER ID:", user.id);

  useEffect(() => {
    selectedContactRef.current = selectedContact;
    selectedGroupRef.current = selectedGroup;
  }, [selectedContact, selectedGroup]);

function handleTyping() {
  const channel = typingChannelRef.current;

  if (!channel || !selectedContact || selectedGroup) {
    return;
  }

  if (!isTyping) {
    setIsTyping(true);

    channel.send({
      type: "broadcast",
      event: "typing",
      payload: {
        userId: user.id,
      },
    });
  }

  clearTimeout(typingTimeoutRef.current);

  typingTimeoutRef.current = setTimeout(() => {
    setIsTyping(false);

    channel.send({
      type: "broadcast",
      event: "stopped_typing",
      payload: {
        userId: user.id,
      },
    });
  }, 1500);
}
function stopTyping() {
  clearTimeout(typingTimeoutRef.current);

  setIsTyping(false);

  typingChannelRef.current?.send({
    type: "broadcast",
    event: "stopped_typing",
    payload: {
      userId: user.id,
    },
  });
}
useEffect(() => {
  return () => {
    clearTimeout(typingTimeoutRef.current);
  };
}, []);


function formatMessageTime(dateString) {
  if (!dateString) return "";

  const messageDate = new Date(dateString);

  if (Number.isNaN(messageDate.getTime())) {
    return "";
  }

  // Prevent small clock differences from showing the wrong time.
  const secondsAgo = Math.max(
    0,
    Math.floor((currentTime - messageDate.getTime()) / 1000)
  );

  const minutesAgo = Math.floor(secondsAgo / 60);
  const hoursAgo = Math.floor(secondsAgo / 3600);
  const daysAgo = Math.floor(secondsAgo / 86400);
  const weeksAgo = Math.floor(daysAgo / 7);
  const monthsAgo = Math.floor(daysAgo / 30.4375);
  const yearsAgo = Math.floor(daysAgo / 365.25);

  if (secondsAgo < 60) return "Just now";

  if (minutesAgo < 60) {
    return `${minutesAgo} minute${minutesAgo === 1 ? "" : "s"} ago`;
  }

  if (hoursAgo < 24) {
    return `${hoursAgo} hour${hoursAgo === 1 ? "" : "s"} ago`;
  }

  if (daysAgo < 7) {
    return `${daysAgo} day${daysAgo === 1 ? "" : "s"} ago`;
  }

  if (daysAgo < 30) {
    return `${weeksAgo} week${weeksAgo === 1 ? "" : "s"} ago`;
  }

  if (daysAgo < 365) {
    return `${monthsAgo} month${monthsAgo === 1 ? "" : "s"} ago`;
  }

  return `${yearsAgo} year${yearsAgo === 1 ? "" : "s"} ago`;
}


useEffect(() => {
  if (!selectedContact || selectedGroup) {
    return;
  }

  const channelName = `typing-${[user.id, selectedContact.id]
    .sort()
    .join("-")}`;

  const channel = supabase.channel(channelName);

  typingChannelRef.current = channel;

  channel
    .on("broadcast", { event: "typing" }, (payload) => {
      if (payload.payload?.userId === selectedContact.id) {
        setOtherUserTyping(true);
      }
    })
    .on("broadcast", { event: "stopped_typing" }, (payload) => {
      if (payload.payload?.userId === selectedContact.id) {
        setOtherUserTyping(false);
      }
    })
    .subscribe((status) => {
      console.log("Typing channel status:", status);
    });

  return () => {
    typingChannelRef.current = null;
    setOtherUserTyping(false);
    supabase.removeChannel(channel);
  };
}, [selectedContact, selectedGroup, user.id]);
  useEffect(() => {
    async function loadProfile() {
      const { data, error } = await supabase
        .from("profiles")
        .select("username, theme, dark_mode")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error("Error loading profile:", error);
        return;
      }

      setUsername(data.username);
      setTheme(data.theme || "purple");
      setDarkMode(data.dark_mode ?? false);

      const { data: tagData, error: tagError } =
        await supabase
          .from("profile_tags")
          .select("tag_id")
          .eq("user_id", user.id)
          .maybeSingle();

      if (tagError) {
        console.error(
          "Error loading profile tag:",
          tagError
        );
      } else if (tagData) {
        setUserTag(tagData.tag_id);
      }
    }

    loadProfile();
  }, [user.id]);

  function canUseTag(tagId) {
    // Normal tags are available to everyone.
    if (!CUSTOM_TAG_PERMISSIONS[tagId]) {
      return true;
    }

    // Special tag: only specifically assigned accounts can use it.
    return CUSTOM_TAG_PERMISSIONS[tagId].includes(user.id);
  }

  useEffect(() => {
    if (!user?.id) return;

    async function loadAllTags() {
      const { data, error } = await supabase
        .from("profile_tags")
        .select("user_id, tag_id");

      if (error) {
        console.error(
          "Error loading profile tags:",
          error
        );
        return;
      }

      const tags = {};

      (data || []).forEach((tag) => {
        tags[tag.user_id] = tag.tag_id;
      });

      setProfileTags(tags);
    }

    loadAllTags();

    const channel = supabase
      .channel(`profile-tags-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "profile_tags",
        },
        (payload) => {
          console.log(
            "Profile tag realtime update:",
            payload
          );

          if (payload.eventType === "DELETE") {
            setProfileTags((current) => {
              const updated = { ...current };

              delete updated[payload.old.user_id];

              return updated;
            });

            return;
          }

          const changedTag = payload.new;

          if (!changedTag?.user_id) return;

          setProfileTags((current) => ({
            ...current,
            [changedTag.user_id]: changedTag.tag_id,
          }));

          // Update our own tag if another realtime event reports it.
          if (changedTag.user_id === user.id) {
            setUserTag(changedTag.tag_id);
          }
        }
      )
      .subscribe((status) => {
        console.log(
          "Profile tag realtime status:",
          status
        );
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user.id]);

  function changeStatus(newStatus) {
    if (!USER_STATUSES[newStatus]) return;

    setUserStatus(newStatus);
    setShowStatusPicker(false);
  }

  useEffect(() => {
    if (!user?.id) return;

    const channel = supabase.channel(
      "friend-chat-presence",
      {
        config: {
          presence: {
            key: user.id,
          },
        },
      }
    );

    presenceChannelRef.current = channel;

    function updatePresenceState() {
      const state = channel.presenceState();

      console.log("RAW PRESENCE STATE:", state);

      const users = {};

      Object.values(state).forEach((presences) => {
        const presence = presences?.[0];

        if (!presence?.userId) return;

        users[presence.userId] = {
          userId: presence.userId,
          username:
            presence.username || "Unknown user",
          status: presence.status || "online",
          onlineAt: presence.onlineAt,
        };
      });

      console.log(
        "PARSED PRESENCE USERS:",
        users
      );

      setPresenceUsers(users);
    }

    channel
      .on(
        "presence",
        { event: "sync" },
        updatePresenceState
      )
      .on(
        "presence",
        { event: "join" },
        updatePresenceState
      )
      .on(
        "presence",
        { event: "leave" },
        updatePresenceState
      )
      .subscribe(async (status) => {
        console.log(
          "Presence channel status:",
          status
        );

        if (status !== "SUBSCRIBED") {
          return;
        }

        presenceReadyRef.current = true;

        const { error } = await channel.track({
          userId: user.id,
          username:
            username || "Unknown user",
          status: userStatus,
          onlineAt: new Date().toISOString(),
        });

        if (error) {
          console.error(
            "Initial presence track error:",
            error
          );
        }

        updatePresenceState();
      });

    return () => {
      presenceReadyRef.current = false;
      presenceChannelRef.current = null;
      supabase.removeChannel(channel);
    };
  }, [user.id]);

  async function changeTag(newTag) {
    if (!USER_TAGS[newTag]) return;

    if (!canUseTag(newTag)) {
      console.warn(
        `User ${user.id} is not allowed to use tag ${newTag}`
      );
      return;
    }

    const { error } = await supabase
      .from("profile_tags")
      .upsert(
        {
          user_id: user.id,
          tag_id: newTag,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "user_id",
        }
      );

    if (error) {
      console.error("Error saving tag:", error);
      alert(
        "Could not save tag: " + error.message
      );
      return;
    }

    setUserTag(newTag);
    setShowTagPicker(false);
  }

  useEffect(() => {
    const channel = presenceChannelRef.current;

    if (!channel || !presenceReadyRef.current) {
      return;
    }

    channel
      .track({
        userId: user.id,
        username:
          username || "Unknown user",
        status: userStatus,
        onlineAt: new Date().toISOString(),
      })
      .then(({ error }) => {
        if (error) {
          console.error(
            "Presence status update error:",
            error
          );
        }
      });
  }, [userStatus, username, user.id]);

  // Load contacts
  useEffect(() => {
    async function loadContacts() {
      const { data, error } = await supabase
        .from("contacts")
        .select(
          "id, contact_id, nickname, profiles:contact_id(id, username)"
        )
        .eq("user_id", user.id);

      if (error) {
        console.error(
          "Error loading contacts:",
          error
        );
        return;
      }

      setContacts(data || []);
      console.log("My contacts:", data);
    }

    loadContacts();
  }, [user.id]);


  // Realtime: refresh contacts when a contact is added.
  useEffect(() => {
    if (!user?.id) return;

    const channel = supabase
      .channel(`contacts-realtime-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "contacts",
          filter: `user_id=eq.${user.id}`,
        },
        async () => {
          const { data, error } = await supabase
            .from("contacts")
            .select(
              "id, contact_id, nickname, profiles:contact_id(id, username)"
            )
            .eq("user_id", user.id);

          if (error) {
            console.error(
              "Error refreshing contacts in realtime:",
              error
            );
            return;
          }

          setContacts(data || []);
        }
      )
      .subscribe((status) => {
        console.log("Contacts realtime status:", status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user.id]);

 
  // Load incoming contact invites
  async function loadContactInvites() {
    const { data, error } = await supabase
      .from("contact_invites")
      .select("id, sender_id, created_at")
      .eq("receiver_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading invites:", error);
      setInviteError(error.message);
      return;
    }

    const invites = data || [];

    if (invites.length === 0) {
      setContactInvites([]);
      setInviteError("");
      return;
    }

    const senderIds = [
      ...new Set(invites.map((invite) => invite.sender_id)),
    ];

    const { data: profiles, error: profileError } =
      await supabase
        .from("profiles")
        .select("id, username")
        .in("id", senderIds);

    if (profileError) {
      console.error("Error loading invite senders:", profileError);
      setInviteError(profileError.message);
      return;
    }

    setInviteError("");

    setContactInvites(
      invites.map((invite) => ({
        ...invite,
        sender: (profiles || []).find(
          (profile) => profile.id === invite.sender_id
        ),
      }))
    );
  }

  // Load invites on startup
  useEffect(() => {
    loadContactInvites();
  }, [user.id]);

  // Refresh invites when Supabase reports a database change
  useEffect(() => {
    const channel = supabase
      .channel(`contact-invites-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "contact_invites",
        },
        () => {
          loadContactInvites();
        }
      )
      .subscribe((status) => {
        console.log("Contact invites realtime:", status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user.id]);



  useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "instant",
    block: "end",
  });
}, [messages, otherUserTyping]);



  useEffect(() => {
    async function loadUnread() {
      const { data, error } = await supabase
        .from("messages")
        .select("user_id")
        .eq("recipient_id", user.id)
        .is("read_at", null);

      if (error) {
        console.error(
          "Error loading unread messages:",
          error
        );
        return;
      }

      const counts = {};

      (data || []).forEach((msg) => {
        if (msg.user_id === user.id) return;

        counts[msg.user_id] =
          (counts[msg.user_id] || 0) + 1;
      });

      setUnreadCounts(counts);
    }

    loadUnread();
  }, [user.id]);

  useEffect(() => {
    async function loadUnreadGroupMessages() {
      const { data, error } = await supabase
        .from("group_messages")
        .select(
          "id, group_id, user_id, created_at"
        )
        .neq("user_id", user.id)
        .order("created_at", {
          ascending: true,
        });

      if (error) {
        console.error(
          "Error loading unread group messages:",
          error
        );
        return;
      }

      const counts = {};

      (data || []).forEach((msg) => {
        const storageKey =
          `group-last-read-${user.id}-${msg.group_id}`;

        const lastRead =
          localStorage.getItem(storageKey);

        // If we've never opened this group, count its messages.
        if (
          !lastRead ||
          new Date(msg.created_at) >
            new Date(lastRead)
        ) {
          counts[msg.group_id] =
            (counts[msg.group_id] || 0) + 1;
        }
      });

      setGroupUnreadCounts(counts);
    }

    loadUnreadGroupMessages();
  }, [user.id]);


useEffect(() => {
  async function loadGroups() {
    const {
      data: memberships,
      error: membershipError,
    } = await supabase
      .from("group_members")
      .select("group_id")
      .eq("user_id", user.id);

    if (membershipError) {
      console.error(
        "Error loading memberships:",
        membershipError
      );
      return;
    }

    const groupIds = (memberships || []).map(
      (membership) => membership.group_id
    );

    if (groupIds.length === 0) {
      setGroups([]);
      setSelectedGroup(null);
      setGroupMembers([]);
      return;
    }

    const { data, error } = await supabase
      .from("groups")
      .select("id, name, created_by, created_at")
      .in("id", groupIds)
      .order("created_at", {
        ascending: true,
      });

    if (error) {
      console.error("Error loading groups:", error);
      return;
    }

    setGroups(data || []);
  }

  loadGroups();
}, [user.id]);


  useEffect(() => {
    async function loadGroupMembers() {
      if (!selectedGroup) {
        setGroupMembers([]);
        return;
      }

      const { data, error } = await supabase
        .from("group_members")
        .select("id, user_id")
        .eq("group_id", selectedGroup.id);

      if (error) {
        console.error(
          "Error loading group members:",
          error
        );
        return;
      }

      if (!data) {
        setGroupMembers([]);
        return;
      }

      const userIds = data.map(
        (member) => member.user_id
      );

      const {
        data: profiles,
        error: profilesError,
      } = await supabase
        .from("profiles")
        .select("id, username")
        .in("id", userIds);

      if (profilesError) {
        console.error(
          "Error loading member profiles:",
          profilesError
        );
        return;
      }

      const membersWithProfiles = data.map(
        (member) => ({
          ...member,
          profile: profiles.find(
            (profile) =>
              profile.id === member.user_id
          ),
        })
      );

      setGroupMembers(membersWithProfiles);
      console.log(
        "Group members:",
        membersWithProfiles
      );
    }

    loadGroupMembers();
  }, [selectedGroup]);

  useEffect(() => {
    async function loadGroupMessages() {
      if (!selectedGroup) {
        return;
      }

      const { data, error } = await supabase
        .from("group_messages")
        .select(
          "id, group_id, user_id, content, created_at"
        )
        .eq("group_id", selectedGroup.id)
        .order("created_at", {
          ascending: true,
        });

      if (error) {
        console.error(
          "Error loading group messages:",
          error
        );
        setMessages([]);
        return;
      }

      if (!data || data.length === 0) {
        setMessages([]);
        return;
      }

      const userIds = [
        ...new Set(
          data.map((msg) => msg.user_id)
        ),
      ];

      const {
        data: profiles,
        error: profilesError,
      } = await supabase
        .from("profiles")
        .select("id, username")
        .in("id", userIds);

      if (profilesError) {
        console.error(
          "Error loading group message profiles:",
          profilesError
        );
        setMessages([]);
        return;
      }

      const messagesWithUsers = data.map(
        (msg) => ({
          id: msg.id,
          text: msg.content,
          sent: msg.user_id === user.id,
          userId: msg.user_id,
          username:
            profiles.find(
              (profile) =>
                profile.id === msg.user_id
            )?.username ||
            "Unknown user",
          createdAt: msg.created_at,
        })
      );

      setMessages(messagesWithUsers);
    }

    loadGroupMessages();
  }, [selectedGroup, user.id]);

  useEffect(() => {
    async function loadConversation() {
      if (!selectedContact || selectedGroup) {
        return;
      }

      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .order("created_at", {
          ascending: true,
        });

      if (error) {
        console.error(
          "Error loading private messages:",
          error
        );
        setMessages([]);
        return;
      }

      const matchingMessages = (data || []).filter(
  (msg) =>
    (msg.user_id === user.id &&
      msg.recipient_id === selectedContact.id) ||
    (msg.user_id === selectedContact.id &&
      msg.recipient_id === user.id)
);

console.log("MESSAGE DEBUG:", {
  totalMessages: data?.length,
  matchingMessages: matchingMessages.length,
  newestMatchingMessage: matchingMessages.at(-1)?.created_at,
  selectedContactId: selectedContact.id
});

const conversationMessages = matchingMessages
        .map((msg) => ({
          id: msg.id,
          text: msg.content,
          sent: msg.user_id === user.id,
          createdAt: msg.created_at,
        }));

      setMessages(conversationMessages);
    }

    loadConversation();
  }, [selectedContact, selectedGroup, user.id]);

  useEffect(() => {
    if (!selectedContact || selectedGroup) {
      return;
    }

    const channel = supabase
      .channel(
        `messages-${user.id}-${selectedContact.id}`
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
        },
        (payload) => {
          const msg = payload.new;

          const belongsToConversation =
            (msg.user_id === user.id &&
              msg.recipient_id ===
                selectedContact.id) ||
            (msg.user_id === selectedContact.id &&
              msg.recipient_id === user.id);

          if (!belongsToConversation) return;

          setMessages((currentMessages) => {
            if (
              currentMessages.some(
                (existing) =>
                  existing.id === msg.id
              )
            ) {
              return currentMessages;
            }

            return [
              ...currentMessages,
              {
                id: msg.id,
                text: msg.content,
                sent: msg.user_id === user.id,
                createdAt: msg.created_at,
              },
            ];
          });
        }
      )
      .subscribe((status) => {
        console.log(
          "Private realtime status:",
          status
        );
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedContact, selectedGroup, user.id]);

  useEffect(() => {
  const channel = supabase
    .channel(`all-group-messages-${user.id}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "group_messages",
      },
      async (payload) => {
        const msg = payload.new;

        console.log(
          "Group realtime message:",
          msg
        );

        // Ignore our own messages for unread counts.
        if (msg.user_id !== user.id) {
          // If this group is NOT currently open,
          // increase its unread count.
          if (
            selectedGroupRef.current?.id !==
            msg.group_id
          ) {
            setGroupUnreadCounts((current) => ({
              ...current,
              [msg.group_id]:
                (current[msg.group_id] || 0) + 1,
            }));
          }
        }

        // Only add the message to the visible chat
        // if this is the group currently open.
        if (
          selectedGroupRef.current?.id !==
          msg.group_id
        ) {
          return;
        }

        const {
          data: profile,
          error,
        } = await supabase
          .from("profiles")
          .select("id, username")
          .eq("id", msg.user_id)
          .single();

        if (error) {
          console.error(
            "Error loading realtime message profile:",
            error
          );
        }

        setMessages((currentMessages) => {
          if (
            currentMessages.some(
              (existing) =>
                existing.id === msg.id
            )
          ) {
            return currentMessages;
          }

          return [
            ...currentMessages,
            {
              id: msg.id,
              text: msg.content,
              sent: msg.user_id === user.id,
              userId: msg.user_id,
              username:
                profile?.username ||
                "Unknown user",
              createdAt: msg.created_at,
            },
          ];
        });
      }
    )
    .subscribe((status, error) => {
      console.log(
        "All group realtime status:",
        status
      );

      if (error) {
        console.error(
          "Group realtime error:",
          error
        );
      }
    });

  return () => {
    supabase.removeChannel(channel);
  };
}, [user.id]);

  useEffect(() => {
    const channel = supabase
      .channel(`unread-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `recipient_id=eq.${user.id}`,
        },
        (payload) => {
          const newMessage = payload.new;

          // Ignore messages sent to yourself.
          if (newMessage.user_id === user.id) {
            return;
          }

          // If this conversation is currently open,
          // mark the new message as read immediately.
          if (
            selectedContactRef.current?.id ===
              newMessage.user_id &&
            !selectedGroupRef.current
          ) {
            supabase
              .from("messages")
              .update({
                read_at:
                  new Date().toISOString(),
              })
              .eq("id", newMessage.id)
              .then(({ error }) => {
                if (error) {
                  console.error(
                    "Error marking realtime message as read:",
                    error
                  );
                }
              });

            return;
          }

          // Otherwise, increase the unread count.
          setUnreadCounts((current) => ({
            ...current,
            [newMessage.user_id]:
              (current[newMessage.user_id] || 0) +
              1,
          }));
        }
      )
      .subscribe((status) => {
        console.log(
          "Unread realtime status:",
          status
        );
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user.id]);

 async function sendMessage() {
  stopTyping();

    if (message.trim() === "") return;

    const trimmedMessage = message.trim();

    const containsBannedWord = BANNED_WORDS.some(
      (word) =>
        trimmedMessage
          .toLowerCase()
          .includes(word.toLowerCase())
    );

    const messageToSend = containsBannedWord
      ? "#".repeat(trimmedMessage.length)
      : trimmedMessage;

    // =========================
    // GROUP MESSAGE
    // =========================

    if (selectedGroup) {
      const { error } = await supabase
  .from("group_messages")
  .insert({
    group_id: selectedGroup.id,
    user_id: user.id,
    content: messageToSend,
  });


      if (error) {
        console.error(
          "Error sending group message:",
          error
        );
        return;
      }

      setMessage("");
      return;
    }

    // =========================
    // PRIVATE MESSAGE
    // =========================

    if (!selectedContact) {
      alert(
        "Select a contact before sending a message."
      );
      return;
    }

    // Actually INSERT the private message
    const { data, error } = await supabase
      .from("messages")
      .insert({
        user_id: user.id,
        recipient_id: selectedContact.id,
        content: messageToSend,
      })
      .select()
      .single();

    if (error) {
      console.error(
        "Error sending private message:",
        error
      );
      alert(
        "Could not send message: " + error.message
      );
      return;
    }

    console.log(
      "Private message sent:",
      data
    );

    // Clear input
    setMessage("");

    // Mark any messages from the other person as read
    const { error: readError } = await supabase
      .from("messages")
      .update({
        read_at: new Date().toISOString(),
      })
      .eq("user_id", selectedContact.id)
      .eq("recipient_id", user.id)
      .is("read_at", null);

    if (readError) {
      console.error(
        "Error marking messages as read:",
        readError
      );
    } else {
      setUnreadCounts((current) => ({
        ...current,
        [selectedContact.id]: 0,
      }));
    }
  }

  async function searchForContact() {
    const search = contactSearch.trim();

    setSearchResult(null);
    setContactError("");

    if (search === "") {
      setContactError(
        "Enter a username to search for."
      );
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("id, username")
      .ilike("username", search)
      .maybeSingle();

    if (error) {
      console.error(
        "Error searching for contact:",
        error
      );
      setContactError(error.message);
      return;
    }

    if (!data) {
      setContactError(
        "No user found with that username."
      );
      return;
    }

    if (data.id === user.id) {
      setContactError(
        "You can't add yourself as a contact."
      );
      return;
    }

    setSearchResult(data);
  }

  async function changeUsername() {
    const trimmedUsername =
      newUsername.trim();

    if (trimmedUsername.length < 3) {
      setUsernameError(
        "Username must be at least 3 characters."
      );
      return;
    }

    if (trimmedUsername.length > 20) {
      setUsernameError(
        "Username must be 20 characters or less."
      );
      return;
    }

    if (trimmedUsername === username) {
      setUsernameError(
        "That's already your username."
      );
      return;
    }

    setUsernameError("");

    const { error } = await supabase
      .from("profiles")
      .update({
        username: trimmedUsername,
      })
      .eq("id", user.id);

    if (error) {
      if (error.code === "23505") {
        setUsernameError(
          "That username is already taken."
        );
      } else {
        setUsernameError(error.message);
      }

      return;
    }

    setUsername(trimmedUsername);
    setNewUsername("");
    setUsernameEditorOpen(false);
  }

  async function changeTheme(newTheme) {
    setThemeError("");

    const { error } = await supabase
      .from("profiles")
      .update({ theme: newTheme })
      .eq("id", user.id);

    if (error) {
      console.error(
        "Error changing theme:",
        error
      );
      setThemeError(error.message);
      return;
    }

    setTheme(newTheme);
  }

  async function changeDarkMode(enabled) {
    console.log(
      "Saving dark mode:",
      enabled
    );

    const { data, error } = await supabase
      .from("profiles")
      .update({
        dark_mode: enabled,
      })
      .eq("id", user.id)
      .select("dark_mode")
      .single();

    if (error) {
      console.error(
        "DARK MODE SAVE ERROR:",
        error
      );
      alert(
        "Could not save dark mode: " +
          error.message
      );
      return;
    }

    console.log(
      "Dark mode saved:",
      data
    );

    setDarkMode(data.dark_mode);
  }

async function renameContact(contactRowId) {
  const trimmedName = editingContactName.trim();

  if (!trimmedName) {
    alert("Enter a contact name.");
    return;
  }

  if (trimmedName.length > 30) {
    alert("Contact name must be 30 characters or less.");
    return;
  }

  const { data, error } = await supabase
    .from("contacts")
    .update({ nickname: trimmedName })
    .eq("id", contactRowId)
    .eq("user_id", user.id)
    .select("id, nickname");

  if (error) {
    console.error("Error renaming contact:", error);
    alert("Could not rename contact: " + error.message);
    return;
  }

  // The update must affect exactly one contact.
  if (!data || data.length !== 1) {
    console.error("Unexpected rename result:", {
      contactRowId,
      userId: user.id,
      returnedRows: data,
    });

    alert(
      "No contact was updated. Check your contact ID and Supabase permissions."
    );
    return;
  }

  const updatedContact = data[0];

  setContacts((currentContacts) =>
    currentContacts.map((contact) =>
      contact.id === contactRowId
        ? { ...contact, nickname: updatedContact.nickname }
        : contact
    )
  );

  setEditingContactId(null);
  setEditingContactName("");
}
  
  async function addContact() {
    if (!searchResult) return;

    setContactError("");

    // Check whether this person is already a contact.
    const alreadyContact = contacts.some(
      (contact) => contact.contact_id === searchResult.id
    );

    if (alreadyContact) {
      setContactError("This person is already a contact.");
      return;
    }

    // Send an invitation instead of adding them immediately.
    const { error } = await supabase
      .from("contact_invites")
      .insert({
        sender_id: user.id,
        receiver_id: searchResult.id,
      });

    if (error) {
      if (error.code === "23505") {
        setContactError("An invitation has already been sent.");
      } else {
        setContactError(error.message);
      }
      return;
    }

    setSearchResult(null);
    setContactSearch("");

    alert("Contact invitation sent!");
  }




async function acceptContactInvite(invite) {
  if (!invite?.id || !invite?.sender_id || !user?.id) {
    setInviteError("Invalid contact invitation.");
    return;
  }

  setInviteError("");

  try {
    const { error } = await supabase.rpc(
      "accept_contact_invite",
      { p_invite_id: invite.id }
    );

    if (error) throw error;

    const { data, error: refreshError } = await supabase
      .from("contacts")
      .select(
        "id, contact_id, nickname, profiles:contact_id(id, username)"
      )
      .eq("user_id", user.id);

    if (refreshError) throw refreshError;

    setContacts(data || []);

    setContactInvites((current) =>
      current.filter((item) => item.id !== invite.id)
    );
  } catch (error) {
    console.error("Error accepting contact invite:", error);
    setInviteError(
      error?.message || "Could not accept invitation."
    );
  }
}


  async function declineContactInvite(invite) {
    setInviteError("");

    const { data, error } = await supabase
      .from("contact_invites")
      .delete()
      .eq("id", invite.id)
      .eq("receiver_id", user.id)
      .select("id");

    if (error || !data?.length) {
      setInviteError(
        error?.message || "Could not decline this invite."
      );
      return;
    }

    setContactInvites((current) =>
      current.filter((item) => item.id !== invite.id)
    );
  }


  async function removeContact(contactId) {
    const { error } = await supabase
      .from("contacts")
      .delete()
      .eq("user_id", user.id)
      .eq("contact_id", contactId);

    if (error) {
      console.error(
        "Error removing contact:",
        error
      );
      alert(
        "Could not remove contact: " +
          error.message
      );
      return;
    }

    const {
      data: remainingContact,
      error: checkError,
    } = await supabase
      .from("contacts")
      .select("id")
      .eq("user_id", user.id)
      .eq("contact_id", contactId)
      .maybeSingle();

    if (checkError) {
      console.error(
        "Error checking contact:",
        checkError
      );
      return;
    }

    if (remainingContact) {
      alert(
        "The contact is still in the database."
      );
      return;
    }

    setContacts((currentContacts) =>
      currentContacts.filter(
        (contact) =>
          contact.contact_id !== contactId
      )
    );

    if (selectedContact?.id === contactId) {
      setSelectedContact(null);
      setMessages([]);
    }
  }

  async function createGroup() {
    const trimmedName = groupName.trim();

    if (trimmedName === "") {
      setGroupError("Enter a group name.");
      return;
    }

    if (trimmedName.length > 30) {
      setGroupError(
        "Group name must be 30 characters or less."
      );
      return;
    }

    setGroupError("");

    const {
      data: group,
      error: groupError,
    } = await supabase
      .from("groups")
      .insert({
        name: trimmedName,
        created_by: user.id,
      })
      .select()
      .single();

    if (groupError) {
      console.error(
        "Error creating group:",
        groupError
      );
      setGroupError(groupError.message);
      return;
    }

    const { error: memberError } =
      await supabase
        .from("group_members")
        .insert({
          group_id: group.id,
          user_id: user.id,
        });

    if (memberError) {
      console.error(
        "Error adding group creator:",
        memberError
      );
      setGroupError(memberError.message);

      // Clean up the group if adding the creator failed.
      await supabase
        .from("groups")
        .delete()
        .eq("id", group.id);

      return;
    }

    setGroups((currentGroups) => [
      ...currentGroups,
      group,
    ]);

    setSelectedGroup(group);
    setGroupName("");
    setCreateGroupOpen(false);

    console.log("Group created:", group);
  }


async function kickGroupMember(member) {
  if (!selectedGroup) return;

  // Only the creator can kick members.
  if (selectedGroup.created_by !== user.id) {
    alert("Only the group creator can kick members.");
    return;
  }

  // The creator cannot kick themselves.
  if (member.user_id === selectedGroup.created_by) {
    alert("You cannot kick yourself from your own group.");
    return;
  }

  const memberName =
    member.profile?.username || "this member";

  const confirmed = window.confirm(
    `Are you sure you want to kick ${memberName} from "${selectedGroup.name}"?`
  );

  if (!confirmed) return;

  const { data, error } = await supabase
    .from("group_members")
    .delete()
    .eq("id", member.id)
    .eq("group_id", selectedGroup.id)
    .select("id");

  if (error) {
    console.error("Error kicking group member:", error);
    alert("Could not kick member: " + error.message);
    return;
  }

  // Check that a membership was actually deleted.
  if (!data || data.length === 0) {
    alert(
      "The member was not removed. Check your Supabase permissions."
    );
    return;
  }

  // Immediately update the displayed member list.
  setGroupMembers((currentMembers) =>
    currentMembers.filter(
      (currentMember) => currentMember.id !== member.id
    )
  );

  setMemberError("");
  alert(`${memberName} was removed from the group.`);
}


  async function logOut() {
    await supabase.auth.signOut();
  }

  return (
    <div
      className="app"
      data-theme={darkMode ? "dark" : "light"}
      style={{
        "--primary": THEMES[theme],
      }}
    >
      <aside className="sidebar">
        <h2>Friend Chat</h2>

        {/* =====================================================
            PROFILE
            ===================================================== */}

        <SidebarSection
          icon="👤"
          title="My profile"
          open={profileOpen}
          onToggle={() =>
            setProfileOpen(
              (current) => !current
            )
          }
        >
          <div className="friend">
            <div className="avatar">
              {username
                ?.charAt(0)
                .toUpperCase() || "?"}
            </div>

            <div className="friend-info">
              <strong>
                {username || "Loading..."}
              </strong>

              {/* STATUS */}
              <button
                type="button"
                className="status-button"
                onClick={() =>
                  setShowStatusPicker(
                    (current) => !current
                  )
                }
              >
                <span>
                  {
                    USER_STATUSES[userStatus]
                      .emoji
                  }{" "}
                  {
                    USER_STATUSES[userStatus]
                      .label
                  }
                </span>

                <span className="status-arrow">
                  {showStatusPicker
                    ? "▲"
                    : "▼"}
                </span>
              </button>

              {/* TAG */}
              <button
                type="button"
                className="tag-button"
                onClick={() =>
                  setShowTagPicker(
                    (current) => !current
                  )
                }
              >
                <span className="profile-tag-pill">
                  <span className="profile-tag-emoji">
                    {USER_TAGS[userTag]
                      ?.emoji}
                  </span>

                  <span>
                    {USER_TAGS[userTag]
                      ?.label ||
                      "Choose a tag"}
                  </span>
                </span>

                <span className="status-arrow">
                  {showTagPicker
                    ? "▲"
                    : "▼"}
                </span>
              </button>
            </div>
          </div>

          {/* STATUS MENU */}
          {showStatusPicker && (
            <div className="status-menu">
              <div className="status-menu-header">
                <strong>
                  Set your status
                </strong>

                <span>
                  How are you doing?
                </span>
              </div>

              <div className="status-options">
                {Object.entries(
                  USER_STATUSES
                ).map(
                  ([
                    statusId,
                    status,
                  ]) => (
                    <button
                      type="button"
                      key={statusId}
                      className={`status-option ${
                        userStatus ===
                        statusId
                          ? "selected"
                          : ""
                      }`}
                      onClick={() =>
                        changeStatus(
                          statusId
                        )
                      }
                    >
                      <span className="status-option-icon">
                        {status.emoji}
                      </span>

                      <span className="status-option-text">
                        {status.label}
                      </span>

                      {userStatus ===
                        statusId && (
                        <span className="status-check">
                          ✓
                        </span>
                      )}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {/* TAG MENU */}
          {showTagPicker && (
            <div className="tag-menu">
              <div className="tag-menu-header">
                <strong>
                  Choose your tag
                </strong>

                <span>
                  Show people your vibe
                </span>
              </div>

              <div className="tag-options">
                {Object.entries(USER_TAGS)
                  .filter(
                    ([tagId]) =>
                      canUseTag(tagId)
                  )
                  .map(
                    ([tagId, tag]) => (
                      <button
                        type="button"
                        key={tagId}
                        className={`tag-option ${
                          userTag ===
                          tagId
                            ? "selected"
                            : ""
                        }`}
                        onClick={() =>
                          changeTag(
                            tagId
                          )
                        }
                      >
                        <span className="tag-option-icon">
                          {tag.emoji}
                        </span>

                        <span className="tag-option-text">
                          {tag.label}
                        </span>

                        {userTag ===
                          tagId && (
                          <span className="tag-check">
                            ✓
                          </span>
                        )}
                      </button>
                    )
                  )}
              </div>
            </div>
          )}
        </SidebarSection>


  {/* CONTACT INVITES */}
  <SidebarSection
    icon="✉️"
    title={`Contact invites${
      contactInvites.length > 0
        ? ` (${contactInvites.length})`
        : ""
    }`}
    open={invitesOpen}
    onToggle={() =>
      setInvitesOpen((current) => !current)
    }
  >
    {inviteError && (
      <p className="sidebar-error">{inviteError}</p>
    )}

    {contactInvites.length === 0 ? (
      <p className="empty-sidebar-message">
        No pending contact invites.
      </p>
    ) : (
      contactInvites.map((invite) => (
        <div className="contact-item" key={invite.id}>
          <div className="avatar">
            {invite.sender?.username
              ?.charAt(0)
              .toUpperCase() || "?"}
          </div>

          <div className="contact-details">
            <strong>
              {invite.sender?.username || "Unknown user"}
            </strong>

            <p className="contact-status">
              Wants to be your contact
            </p>

            <div className="invite-actions">
              <button
                type="button"
                className="sidebar-primary-button"
                onClick={() => acceptContactInvite(invite)}
              >
                Accept
              </button>

              <button
                type="button"
                onClick={() => declineContactInvite(invite)}
              >
                Decline
              </button>
            </div>
          </div>
        </div>
      ))
    )}
  </SidebarSection>

        {/* =====================================================
            CONTACTS
            ===================================================== */}

        <SidebarSection
          icon="👥"
          title={`Your contacts${
  totalUnreadMessages > 0
    ? ` (${totalUnreadMessages})`
    : ""
}`}
          open={contactsOpen}
          
onToggle={() => {
  const isClosing = contactsOpen;

  // Open or close the contacts section.
  setContactsOpen((current) => !current);

  // Only close the conversation when collapsing contacts.
  if (isClosing) {
    stopTyping();
    setSelectedContact(null);
    setSelectedGroup(null);
    setMessages([]);
    setMessage("");
    setOtherUserTyping(false);
  }
}}
        >
          <input
  type="text"
  className="contact-search-input"
  placeholder="🔍 Search contacts..."
  value={contactListSearch}
  onChange={(event) =>
    setContactListSearch(event.target.value)
  }
  onClick={(event) => event.stopPropagation()}
  aria-label="Search your contacts"
/>
          {contacts.length === 0 ? (
            <p className="empty-sidebar-message">
              No contacts yet.
            </p>
          ) : (

contacts
  .slice()

.sort((a, b) => {
  // Check whether each contact is online.
  const onlineA = !!presenceUsers[a.profiles.id];
  const onlineB = !!presenceUsers[b.profiles.id];

  // Put online contacts first.
  if (onlineA !== onlineB) {
    return onlineA ? -1 : 1;
  }

  // Get the search text.
  const search = contactListSearch
    .trim()
    .toLowerCase();

  // Get each contact's displayed name.
  const nameA = (
    a.nickname?.trim() || a.profiles.username || ""
  ).toLowerCase();

  const nameB = (
    b.nickname?.trim() || b.profiles.username || ""
  ).toLowerCase();

  // Matching contacts go to the top.
  const matchA =
    search !== "" && nameA.includes(search);

  const matchB =
    search !== "" && nameB.includes(search);

  if (matchA !== matchB) {
    return matchA ? -1 : 1;
  }

  // Keep unread-message sorting.
  const unreadA =
    unreadCounts[a.profiles.id] || 0;

  const unreadB =
    unreadCounts[b.profiles.id] || 0;

  return unreadB - unreadA;
})

  .map((contact) => {

              const contactId =
                contact.profiles.id;

              const tagId =
                profileTags[contactId];

              const tag =
                USER_TAGS[tagId];

              const presence =
                presenceUsers[contactId];

              const status = presence
                ? USER_STATUSES[
                    presence.status
                  ] ||
                  USER_STATUSES.online
                : null;

              const isSelected =
                selectedContact?.id ===
                contactId;

              return (
                <div
                  className={`contact-item ${
                    isSelected
                      ? "selected-contact"
                      : ""
                  }`}
                  key={contact.id}
                  onClick={async () => {
  setSelectedContact(contact.profiles);
  setSelectedGroup(null);
  setMessages([]);


                    setUnreadCounts(
                      (current) => ({
                        ...current,
                        [contactId]: 0,
                      })
                    );

                    const { error } =
                      await supabase
                        .from("messages")
                        .update({
                          read_at:
                            new Date().toISOString(),
                        })
                        .eq(
                          "user_id",
                          contactId
                        )
                        .eq(
                          "recipient_id",
                          user.id
                        )
                        .is(
                          "read_at",
                          null
                        );

                    if (error) {
                      console.error(
                        "Error marking messages as read:",
                        error
                      );
                    }
                  }}
                >
                  <div className="avatar">
  {(contact.nickname?.trim() ||
    contact.profiles.username)
    .charAt(0)
    .toUpperCase()}
</div>

                  <div className="contact-details">
                    <div className="contact-name-row">
                      
{editingContactId === contact.id ? (
  <form
    className="rename-contact-form"
    onSubmit={(event) => {
      event.preventDefault();
      event.stopPropagation();
      renameContact(contact.id);
    }}
    onClick={(event) => event.stopPropagation()}
  >
    <input
      type="text"
      value={editingContactName}
      onChange={(event) =>
        setEditingContactName(event.target.value)
      }
      maxLength={30}
      autoFocus
      aria-label="New contact name"
    />

    <button type="submit">
      Save
    </button>

    <button
      type="button"
      onClick={() => {
        setEditingContactId(null);
        setEditingContactName("");
      }}
    >
      Cancel
    </button>
  </form>
) : (
  <>
    <strong>
      {contact.nickname?.trim() ||
        contact.profiles.username}
    </strong>

    <button
      type="button"
      className="rename-contact-button"
      aria-label="Rename contact"
      title="Rename contact"
      onClick={(event) => {
        event.stopPropagation();
        setEditingContactId(contact.id);
        setEditingContactName(
          contact.nickname || contact.profiles.username
        );
      }}
    >
      ✎
    </button>
  </>
)}

                      {unreadCounts[
                        contactId
                      ] > 0 && (
                        <span className="unread-badge">
                          {
                            unreadCounts[
                              contactId
                            ]
                          }{" "}
                          new
                        </span>
                      )}
                    </div>

                    {tag && (
                      <div className="contact-tag">
                        <span>
                          {tag.emoji}
                        </span>

                        <span>
                          {tag.label}
                        </span>
                      </div>
                    )}

                    {status ? (
                      <p className="contact-status">
                        {status.emoji}{" "}
                        {status.label}
                      </p>
                    ) : (
                      <p className="contact-status offline">
                        ⚪ Offline
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    className="remove-contact-button"
                    onClick={(event) => {
                      event.stopPropagation();
                      removeContact(
                        contact.contact_id
                      );
                    }}
                  >
                    ×
                  </button>
                </div>
              );
            })
          )}
        </SidebarSection>

{/* =====================================================
            GROUPS
            ===================================================== */}

        
<SidebarSection
  icon="👨‍👩‍👧"
  title={`Group chats${
    totalUnreadGroupMessages > 0
      ? ` (${totalUnreadGroupMessages})`
      : ""
  }`}
  open={groupsOpen}
  onToggle={() => {
    const isClosing = groupsOpen;

    // Open or close the group chats section.
    setGroupsOpen((current) => !current);

    // Only close the conversation when collapsing group chats.
    if (isClosing) {
      stopTyping();
      setSelectedGroup(null);
      setSelectedContact(null);
      setMessages([]);
      setMessage("");
      setGroupMembers([]);
      setGroupMembersOpen(false);
      setShowAddMembers(false);
      setOtherUserTyping(false);
    }
  }}
>

          <button
            type="button"
            className="create-group-button"
            onClick={() =>
              setCreateGroupOpen(
                (current) => !current
              )
            }
          >
            {createGroupOpen
              ? "− Cancel"
              : "+ Create group"}
          </button>

          {createGroupOpen && (
            <div className="create-group-panel">
              <input
                type="text"
                placeholder="Group name..."
                value={groupName}
                onChange={(event) => {
                  setGroupName(
                    event.target.value
                  );
                  setGroupError("");
                }}
                maxLength={30}
              />

              <button
                type="button"
                className="sidebar-primary-button"
                onClick={async () => {
                  await createGroup();
                  setCreateGroupOpen(
                    false
                  );
                }}
              >
                Create group
              </button>

              {groupError && (
                <p className="sidebar-error">
                  {groupError}
                </p>
              )}
            </div>
          )}

          <div className="subsection-label">
            Your groups
          </div>
<input
  type="text"
  className="contact-search-input"
  placeholder="🔍 Search group chats..."
  value={groupListSearch}
  onChange={(event) =>
    setGroupListSearch(event.target.value)
  }
  onClick={(event) => event.stopPropagation()}
  aria-label="Search group chats"
/>
          {groups.length === 0 ? (
            <p className="empty-sidebar-message">
              No groups yet.
            </p>
          ) : (
           groups
  .slice()
  .sort((a, b) => {
    const search = groupListSearch
      .trim()
      .toLowerCase();

    const nameA = (a.name || "").toLowerCase();
    const nameB = (b.name || "").toLowerCase();

    const matchA =
      search !== "" && nameA.includes(search);

    const matchB =
      search !== "" && nameB.includes(search);

    // Put matching group names first.
    if (matchA !== matchB) {
      return matchA ? -1 : 1;
    }

    // Within each group, keep unread chats first.
    const unreadA =
      groupUnreadCounts[a.id] || 0;

    const unreadB =
      groupUnreadCounts[b.id] || 0;

    return unreadB - unreadA;
  })
  .map((group) => {
              const isSelected =
                selectedGroup?.id ===
                group.id;

              return (
                <div
                  className={`contact-item ${
                    isSelected
                      ? "selected-contact"
                      : ""
                  }`}
                  key={group.id}
                  onClick={() => {
                    setSelectedGroup(
                      group
                    );
                    setSelectedContact(
                      null
                    );
                    setGroupMembersOpen(
                      false
                    );

                    // Remember when this group was last viewed.
                    localStorage.setItem(
                      `group-last-read-${user.id}-${group.id}`,
                      new Date().toISOString()
                    );

                    // Immediately remove the badge.
                    setGroupUnreadCounts(
                      (current) => ({
                        ...current,
                        [group.id]: 0,
                      })
                    );
                  }}
                >
                  <div className="avatar">
                    {group.name
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div className="contact-details">
                    <div className="contact-name-row">
                      <strong>
                        {group.name}
                      </strong>

                      {groupUnreadCounts[
                        group.id
                      ] > 0 && (
                        <span className="unread-badge">
                          {
                            groupUnreadCounts[
                              group.id
                            ]
                          }{" "}
                          new
                        </span>
                      )}
                    </div>

                    <p className="contact-status">
                      Group chat
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </SidebarSection>

{/* =====================================================
            SELECTED GROUP
            ===================================================== */}

        {selectedGroup && (
          <SidebarSection
            icon="🧑‍🤝‍🧑"
            title={`${selectedGroup.name} members`}
            open={groupMembersOpen}
            onToggle={() =>
              setGroupMembersOpen(
                (current) => !current
              )
            }
          >
            {selectedGroup.created_by ===
              user.id && (
              <div className="group-management">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddMembers(
                      (current) => !current
                    );
                    setMemberError("");
                  }}
                >
                  {showAddMembers
                    ? "− Hide add members"
                    : "+ Add members"}
                </button>

                {showAddMembers && (
                  <div className="add-members">
                    <h4>
                      Add people to{" "}
                      {
                        selectedGroup.name
                      }
                    </h4>

                    {contacts.length ===
                    0 ? (
                      <p>
                        You don't have any
                        contacts to add.
                      </p>
                    ) : (
                      contacts.map(
                        (contact) => {
                          const alreadyMember =
                            groupMembers.some(
                              (member) =>
                                member.user_id ===
                                contact
                                  .profiles
                                  .id
                            );

                          if (
                            alreadyMember
                          )
                            return null;

                          return (
                            <div
                              className="add-member-row"
                              key={
                                contact.id
                              }
                            >
                              <span>
                                {
                                  contact
                                    .profiles
                                    .username
                                }
                              </span>

                              <button
                                type="button"
                                onClick={async () => {
                                  const {
                                    error,
                                  } =
                                    await supabase
                                      .from(
                                        "group_members"
                                      )
                                      .insert(
                                        {
                                          group_id:
                                            selectedGroup.id,
                                          user_id:
                                            contact
                                              .profiles
                                              .id,
                                        }
                                      );

                                  if (
                                    error
                                  ) {
                                    if (
                                      error.code ===
                                      "23505"
                                    ) {
                                      setMemberError(
                                        "That person is already in the group."
                                      );
                                    } else {
                                      console.error(
                                        "Error adding member:",
                                        error
                                      );

                                      setMemberError(
                                        error.message
                                      );
                                    }

                                    return;
                                  }

                                  const {
                                    data: updatedMembers,
                                    error: membersError,
                                  } =
                                    await supabase
                                      .from(
                                        "group_members"
                                      )
                                      .select(
                                        "id, user_id, profiles:profiles!group_members_user_id_fkey(id, username)"
                                      )
                                      .eq(
                                        "group_id",
                                        selectedGroup.id
                                      );

                                  if (
                                    membersError
                                  ) {
                                    console.error(
                                      "Error refreshing group members:",
                                      membersError
                                    );
                                  } else {
                                    setGroupMembers(
                                      updatedMembers ||
                                        []
                                    );
                                  }

                                  setMemberError(
                                    ""
                                  );
                                }}
                              >
                                Add
                              </button>
                            </div>
                          );
                        }
                      )
                    )}

                    {memberError && (
                      <p className="sidebar-error">
                        {memberError}
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  className="danger-button"
                  onClick={async () => {
                    const confirmed =
                      window.confirm(
                        `Are you sure you want to delete "${selectedGroup.name}"? This cannot be undone.`
                      );

                    if (!confirmed)
                      return;

                    const { error } =
                      await supabase
                        .from("groups")
                        .delete()
                        .eq(
                          "id",
                          selectedGroup.id
                        );

                    if (error) {
                      console.error(
                        "Error deleting group:",
                        error
                      );
                      setGroupError(
                        error.message
                      );
                      return;
                    }

                    setGroups(
                      (currentGroups) =>
                        currentGroups.filter(
                          (group) =>
                            group.id !==
                            selectedGroup.id
                        )
                    );

                    setSelectedGroup(
                      null
                    );
                    setGroupMembers([]);
                    setMessages([]);
                    setGroupError("");

                    alert(
                      "Group deleted."
                    );
                  }}
                >
                  Delete group
                </button>
              </div>
            )}

            {selectedGroup.created_by !==
              user.id && (
              <div className="group-management">
                <button
                  type="button"
                  className="danger-button"
                  onClick={async () => {
                    const confirmed =
                      window.confirm(
                        `Leave "${selectedGroup.name}"?`
                      );

                    if (!confirmed)
                      return;

                    const { error } =
                      await supabase
                        .from("group_members")
                        .delete()
                        .eq(
                          "group_id",
                          selectedGroup.id
                        )
                        .eq(
                          "user_id",
                          user.id
                        );

                    if (error) {
                      console.error(
                        "Error leaving group:",
                        error
                      );
                      setGroupError(
                        error.message
                      );
                      return;
                    }

                    setGroups(
                      (currentGroups) =>
                        currentGroups.filter(
                          (group) =>
                            group.id !==
                            selectedGroup.id
                        )
                    );

                    setSelectedGroup(
                      null
                    );
                    setGroupMembers([]);
                    setMessages([]);
                    setGroupError("");

                    alert(
                      "You left the group."
                    );
                  }}
                >
                  Leave group
                </button>
              </div>
            )}

            {groupError && (
              <p className="sidebar-error">
                {groupError}
              </p>
            )}

            
<div className="member-list">
  {groupMembers.map((member) => {
    const isCreator =
      member.user_id === selectedGroup.created_by;

    const canKick =
      selectedGroup.created_by === user.id &&
      !isCreator;

    return (
      <div
        key={member.id}
        className="contact-item"
      >
        <div className="avatar">
          {member.profile?.username
            ?.charAt(0)
            .toUpperCase() || "?"}
        </div>

        <strong>
          {member.profile?.username || "Unknown user"}
          {isCreator ? " (Creator)" : ""}
        </strong>

        {canKick && (
  <button
    type="button"
    className="remove-contact-button"
    title={`Remove ${member.profile?.username || "member"} from group`}
    aria-label={`Kick ${member.profile?.username || "member"} from group`}
    onClick={() => kickGroupMember(member)}
  >
    ×
  </button>
)}
      </div>
    );
  })}
</div>

          </SidebarSection>
        )}

{/* =====================================================
            SETTINGS
            ===================================================== */}

        <SidebarSection
          icon="⚙️"
          title="Settings"
          open={settingsOpen}
          onToggle={() =>
            setSettingsOpen(
              (current) => !current
            )
          }
        >
          <div className="settings">
            <div className="settings-block">
              <p>Accent color</p>

              <div className="theme-grid">
                <button
                  type="button"
                  className={
                    theme === "purple"
                      ? "theme-selected"
                      : ""
                  }
                  onClick={() =>
                    changeTheme(
                      "purple"
                    )
                  }
                >
                  🟣 Purple
                </button>

                <button
                  type="button"
                  className={
                    theme === "red"
                      ? "theme-selected"
                      : ""
                  }
                  onClick={() =>
                    changeTheme("red")
                  }
                >
                  🔴 Red
                </button>

                <button
                  type="button"
                  className={
                    theme === "yellow"
                      ? "theme-selected"
                      : ""
                  }
                  onClick={() =>
                    changeTheme(
                      "yellow"
                    )
                  }
                >
                  🟡 Yellow
                </button>

                <button
                  type="button"
                  className={
                    theme === "orange"
                      ? "theme-selected"
                      : ""
                  }
                  onClick={() =>
                    changeTheme(
                      "orange"
                    )
                  }
                >
                  🟠 Orange
                </button>

                <button
                  type="button"
                  className={
                    theme === "green"
                      ? "theme-selected"
                      : ""
                  }
                  onClick={() =>
                    changeTheme(
                      "green"
                    )
                  }
                >
                  🟢 Green
                </button>

                <button
                  type="button"
                  className={
                    theme === "blue"
                      ? "theme-selected"
                      : ""
                  }
                  onClick={() =>
                    changeTheme("blue")
                  }
                >
                  🔵 Blue
                </button>
              </div>

              {themeError && (
                <p className="sidebar-error">
                  {themeError}
                </p>
              )}
            </div>

            <div className="settings-block">
              <p>Appearance</p>

              <div className="appearance-buttons">
                <button
                  type="button"
                  className={
                    !darkMode
                      ? "theme-selected"
                      : ""
                  }
                  onClick={() =>
                    changeDarkMode(false)
                  }
                >
                  ☀️ Light
                </button>

                <button
                  type="button"
                  className={
                    darkMode
                      ? "theme-selected"
                      : ""
                  }
                  onClick={() =>
                    changeDarkMode(true)
                  }
                >
                  🌙 Dark
                </button>
              </div>
            </div>
          </div>
        </SidebarSection>

        {/* =====================================================
            ADD CONTACT
            ===================================================== */}

        <SidebarSection
          icon="➕"
          title="Add a contact"
          open={addContactOpen}
          onToggle={() =>
            setAddContactOpen(
              (current) => !current
            )
          }
        >
         <input
  type="text"
  className="contact-search-input"
  placeholder="🔍 Search username..."
  value={contactSearch}
  onChange={(event) => {
    setContactSearch(event.target.value);
    setContactError("");
    setSearchResult(null);
  }}
/>

          <button
            type="button"
            className="sidebar-primary-button"
            onClick={searchForContact}
          >
            Search
          </button>

          {contactError && (
            <p className="sidebar-error">
              {contactError}
            </p>
          )}

          {searchResult && (
            <div className="search-result">
              <div className="search-result-user">
                <div className="avatar small">
                  {searchResult.username
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <strong>
                  {searchResult.username}
                </strong>
              </div>

              <button
                type="button"
                onClick={addContact}
              >
                Send invite
              </button>
            </div>
          )}
        </SidebarSection>

        {/* =====================================================
            USERNAME
            ===================================================== */}

        <SidebarSection
          icon="✏️"
          title="Username"
          open={usernameEditorOpen}
          onToggle={() => {
            setUsernameEditorOpen(
              (current) => !current
            );
            setUsernameError("");
            setNewUsername(username);
          }}
        >
          <input
  type="text"
  className="contact-search-input"
  placeholder="New username"
  value={newUsername}
  onChange={(event) => {
    setNewUsername(event.target.value);
    setUsernameError("");
  }}
  minLength={3}
  maxLength={20}
/>

          <button
            type="button"
            className="sidebar-primary-button"
            onClick={changeUsername}
          >
            Save username
          </button>

          {usernameError && (
            <p className="sidebar-error">
              {usernameError}
            </p>
          )}
        </SidebarSection>

        <button
          type="button"
          className="logout-button"
          onClick={logOut}
        >
          🚪 Log out
        </button>
      </aside>

      <main className="chat">
        <header className="chat-header">
          <div className="avatar">
            {selectedGroup
              ? selectedGroup.name
                  .charAt(0)
                  .toUpperCase()
              : selectedContact
              ? selectedContact.username
                  .charAt(0)
                  .toUpperCase()
              : "?"}
          </div>

          <div>
            <h3>
              {selectedGroup
                ? selectedGroup.name
                : selectedContact
                ? selectedContact.username
                : "Select a contact"}
            </h3>

            <p>
              {selectedGroup
                ? "Group chat"
                : selectedContact
                ? (() => {
                    const presence =
                      presenceUsers[
                        selectedContact.id
                      ];

                    const tagId =
                      profileTags[
                        selectedContact.id
                      ];

                    const tag =
                      USER_TAGS[tagId];

                    const statusText =
                      presence
                        ? `${
                            (
                              USER_STATUSES[
                                presence.status
                              ] ||
                              USER_STATUSES.online
                            ).emoji
                          } ${
                            (
                              USER_STATUSES[
                                presence.status
                              ] ||
                              USER_STATUSES.online
                            ).label
                          }`
                        : "⚪ Offline";

                    if (!tag) {
                      return statusText;
                    }

                    return `${tag.emoji} ${tag.label} • ${statusText}`;
                  })()
                : "Choose someone from your contacts"}
            </p>
          </div>
        </header>

        <section className="messages">
  {messages.map((msg, index) => (
    <div
      key={msg.id || index}
      className={`message-wrapper ${
        msg.sent ? "sent" : "received"
      }`}
    >
      {selectedGroup && (
        <div className="message-sender">
          {msg.username}
        </div>
      )}

      <div className="message">
        {msg.text}
      </div>

      <div className="message-time">
        {formatMessageTime(msg.createdAt)}
      </div>
    </div>
  ))}

  {otherUserTyping && selectedContact && (
    <div className="typing-indicator">
      {selectedContact.username} is typing . . .
    </div>
  )}

  <div ref={messagesEndRef} />
</section>

<div className="message-box">
  <input
    type="text"
    placeholder="Type a message..."
    value={message}
    maxLength={200}
    onChange={(event) => {
      setMessage(event.target.value);
      handleTyping();
    }}
    onKeyDown={(event) => {
      if (event.key === "Enter") {
        sendMessage();
      }
    }}
  />

  <span className="character-count">
    {message.length}/200
  </span>

  <button onClick={sendMessage}>
    Send
  </button>
</div>
      </main>
    </div>
  );
}

export default App;

const USER_TAGS = {
   DBS: {
    label: "DBS",
    emoji: "✏️"
  }, 
  
  the_shark: {
    label: "The Shark",
    emoji: "🦈",
  }, 
  
  link: {
    label: "Link",
    emoji: "⚔️",
  }, 
  
  dinosaur: {
    label: "Dinosaur",
    emoji: "🦖",
  }, 
 
  dirtbiker: {
    label: "Dirtbiker",
    emoji: "🏍️",
  },

  admin: {
    label: "Admin",
    emoji: "👑",
  },

  dragon: {
    label: "Dragon",
    emoji: "🐉",
  },

  dodo_queen: {
    label: "Dodo Queen",
    emoji: "🦤",
  },

  just_chatting: {
    label: "Just Chatting",
    emoji: "💬",
  },

  night_owl: {
    label: "Night Owl",
    emoji: "🌙",
  },

  early_bird: {
    label: "Early Bird",
    emoji: "☀️",
  },

  certified_yapper: {
    label: "Certified Yapper",
    emoji: "😂",
  },

  bestie: {
    label: "Bestie",
    emoji: "🫶",
  },

  lurking: {
    label: "Lurking",
    emoji: "👀",
  },

  on_fire: {
    label: "On Fire",
    emoji: "🔥",
  },

  im_dead: {
    label: "I'm Dead",
    emoji: "💀",
  },

  overthinker: {
    label: "Overthinker",
    emoji: "🧠",
  },

  music_lover: {
    label: "Music Lover",
    emoji: "🎧",
  },

  gamer: {
    label: "Gamer",
    emoji: "🎮",
  },

  chronically_online: {
    label: "Chronically Online",
    emoji: "📱",
  },

  main_character: {
    label: "Main Character",
    emoji: "✨",
  },

  probably_sleeping: {
    label: "Probably Sleeping",
    emoji: "💤",
  },

  lowkey: {
    label: "Lowkey",
    emoji: "🤫",
  },

  icon: {
    label: "Icon",
    emoji: "💅",
  },

  barely_functioning: {
    label: "Barely Functioning",
    emoji: "🫠",
  },

  vibing: {
    label: "Vibing",
    emoji: "🧃",
  },

  always_online: {
    label: "Always Online",
    emoji: "🚀",
  },

  softie: {
    label: "Softie",
    emoji: "🌸",
  },

  menace: {
    label: "Menace",
    emoji: "😈",
  },

  nerd: {
    label: "Nerd",
    emoji: "🤓",
  },

  talks_too_much: {
    label: "Talks Too Much",
    emoji: "🗣️",
  },

  mysterious: {
    label: "Mysterious",
    emoji: "🕶️",
  },

  top_tier: {
    label: "Top Tier",
    emoji: "🏆",
  },

  silly_goose: {
    label: "Silly Goose",
    emoji: "🪿",
  },

  in_my_feels: {
    label: "In My Feels",
    emoji: "🌧️",
  },

  big_brain: {
    label: "Big Brain",
    emoji: "💡",
  },

  here_for_a_good_time: {
    label: "Here for a Good Time",
    emoji: "🪩",
  },

  jock: {
    label: "Jock",
    emoji: "🏈",
  },
};
