import Map "mo:core/Map";
import Set "mo:core/Set";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type NewsArticle = {
    id : Text;
    title : Text;
    content : Text;
    summary : Text;
    category : Text;
    author : Text;
    imageUrl : Text;
    isBreaking : Bool;
    isPublished : Bool;
    createdAt : Time.Time;
    updatedAt : Time.Time;
  };

  public type UserProfile = {
    name : Text;
  };

  module NewsArticle {
    public func compare(article1 : NewsArticle, article2 : NewsArticle) : Order.Order {
      switch (article1.createdAt, article2.createdAt) {
        case (createdAt1, createdAt2) {
          Int.compare(createdAt1, createdAt2);
        };
      };
    };
  };

  let categories = Set.fromArray(["রাজনীতি", "খেলাধুলা", "বিনোদন", "আন্তর্জাতিক", "প্রযুক্তি", "ব্যবসা"]);

  let newsArticles = Map.empty<Text, NewsArticle>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Seeds
  let initialArticles = [
    {
      id = "1";
      title = "বাংলাদেশে নতুন প্রযুক্তি বিপ্লব";
      content = "বাংলাদেশে নতুন প্রযুক্তি বিপ্লব চলছে...";
      summary = "বাংলাদেশে নতুন প্রযুক্তির অগ্রগতি...";
      category = "প্রযুক্তি";
      author = "রিপোর্টার ১";
      imageUrl = "https://example.com/image1.jpg";
      isBreaking = true;
      isPublished = true;
      createdAt = 1700000000;
      updatedAt = 1700000000;
    },
    {
      id = "2";
      title = "রাজনৈতিক পরিস্থিতির পরিবর্তন";
      content = "রাজনীতিতে বড় পরিবর্তন দেখা গেছে...";
      summary = "রাজনৈতিক পরিস্থিতির নতুন ভাবনা...";
      category = "রাজনীতি";
      author = "রিপোর্টার ২";
      imageUrl = "https://example.com/image2.jpg";
      isBreaking = false;
      isPublished = true;
      createdAt = 1700000100;
      updatedAt = 1700000100;
    },
    {
      id = "3";
      title = "বিনোদন জগতে নতুন সিনেমা";
      content = "নতুন সিনেমা মুক্তি পাচ্ছে...";
      summary = "বিনোদনের নতুন খবর...";
      category = "বিনোদন";
      author = "রিপোর্টার ৩";
      imageUrl = "https://example.com/image3.jpg";
      isBreaking = false;
      isPublished = true;
      createdAt = 1700000200;
      updatedAt = 1700000200;
    },
    {
      id = "4";
      title = "খেলাধুলায় বড় জয়";
      content = "বাংলাদেশ ক্রিকেট দল বড় জয় পেয়েছে...";
      summary = "খেলাধুলার নতুন রেকর্ড...";
      category = "খেলাধুলা";
      author = "রিপোর্টার ৪";
      imageUrl = "https://example.com/image4.jpg";
      isBreaking = true;
      isPublished = true;
      createdAt = 1700000300;
      updatedAt = 1700000300;
    },
    {
      id = "5";
      title = "আন্তর্জাতিক সম্পর্ক উন্নয়ন";
      content = "আন্তর্জাতিক সম্পর্ক উন্নয়ন হয়েছে...";
      summary = "আন্তর্জাতিক সম্পর্ক নতুন ধাপে...";
      category = "আন্তর্জাতিক";
      author = "রিপোর্টার ৫";
      imageUrl = "https://example.com/image5.jpg";
      isBreaking = false;
      isPublished = true;
      createdAt = 1700000400;
      updatedAt = 1700000400;
    },
    {
      id = "6";
      title = "ব্যবসা খাতে নতুন প্রবৃদ্ধি";
      content = "ব্যবসা খাতে বড় পরিবর্তন...";
      summary = "বাংলাদেশের ব্যবসা বৃদ্ধি পাচ্ছে...";
      category = "ব্যবসা";
      author = "রিপোর্টার ৬";
      imageUrl = "https://example.com/image6.jpg";
      isBreaking = true;
      isPublished = true;
      createdAt = 1700000500;
      updatedAt = 1700000500;
    },
  ];

  // Helper function to generate ID
  func generateId(prefix : Text) : Text {
    prefix # "_" # Time.now().toText();
  };

  var isInitialized = false;

  // User Profile Functions (Required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Public functions - accessible to everyone including guests
  public query func getAllPublishedArticles() : async [NewsArticle] {
    newsArticles.values().toArray().filter(func(article) { article.isPublished });
  };

  public query func getPublishedArticlesByCategory(category : Text) : async [NewsArticle] {
    if (not categories.contains(category)) {
      return [];
    };
    newsArticles.values().toArray().filter(
      func(article) { article.category == category and article.isPublished }
    );
  };

  public query func getBreakingNewsArticles() : async [NewsArticle] {
    newsArticles.values().toArray().filter(func(article) { article.isBreaking and article.isPublished });
  };

  public query func getArticleById(id : Text) : async ?NewsArticle {
    switch (newsArticles.get(id)) {
      case (?article) {
        if (article.isPublished) {
          ?article;
        } else {
          null;
        };
      };
      case null { null };
    };
  };

  // Admin-only functions (require admin role)
  public shared ({ caller }) func createArticle(article : NewsArticle) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create articles");
    };
    let newId = generateId("article");
    let newArticle = {
      article with id = newId;
      createdAt = Time.now();
      updatedAt = Time.now();
    };
    newsArticles.add(newId, newArticle);
  };

  public shared ({ caller }) func updateArticle(id : Text, updatedArticle : NewsArticle) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update articles");
    };
    switch (newsArticles.get(id)) {
      case (null) {
        Runtime.trap("Article not found");
      };
      case (?existingArticle) {
        let newArticle = {
          updatedArticle with id;
          createdAt = existingArticle.createdAt;
          updatedAt = Time.now();
        };
        newsArticles.add(id, newArticle);
      };
    };
  };

  public shared ({ caller }) func deleteArticle(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete articles");
    };
    if (not newsArticles.containsKey(id)) {
      Runtime.trap("Article not found");
    };
    newsArticles.remove(id);
  };

  public shared ({ caller }) func toggleBreakingNews(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can toggle breaking news status");
    };
    switch (newsArticles.get(id)) {
      case (null) {
        Runtime.trap("Article not found");
      };
      case (?article) {
        let updatedArticle = {
          article with isBreaking = not article.isBreaking;
          updatedAt = Time.now();
        };
        newsArticles.add(id, updatedArticle);
      };
    };
  };

  public shared ({ caller }) func togglePublishedStatus(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can toggle published status");
    };
    switch (newsArticles.get(id)) {
      case (null) {
        Runtime.trap("Article not found");
      };
      case (?article) {
        let updatedArticle = {
          article with isPublished = not article.isPublished;
          updatedAt = Time.now();
        };
        newsArticles.add(id, updatedArticle);
      };
    };
  };

  // Initialization function - admin only
  public shared ({ caller }) func initializeBengalNewsPortal() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can initialize the news portal");
    };
    if (isInitialized) {
      Runtime.trap("News portal already initialized");
    };
    for (article in initialArticles.values()) {
      newsArticles.add(article.id, article);
    };
    isInitialized := true;
  };
};
