      package com.novelnest.model;

    import lombok.AllArgsConstructor;
    import lombok.Data;
    import lombok.NoArgsConstructor;

    /**
     * This Java class defines the structure for one book review.
     * The @Data, @NoArgsConstructor, and @AllArgsConstructor tags are Lombok magic
     * that automatically generate code for getting and setting the values below,
     * which keeps our file very clean.
     */
    @Data 
    @NoArgsConstructor 

    @AllArgsConstructor 
    public class BookReview {

        private Long id; // The server's unique ID for this review
        private String bookId; // Which book is being reviewed (ISBN-01, etc.)
        private String userId; // Which user posted the review
        private int rating; // The star rating (1-5)
        private String reviewText; // The written text content
        private String createdAt; // When it was posted

        private int helpfulCount;
        private int unhelpfulCount;
        private int reportCount;
    }
    
