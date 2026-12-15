export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      about_content: {
        Row: {
          content: NonNullable<Json>
          id: string
          section_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          id?: string
          section_key: string
          updated_at?: string
        }
        Update: {
          content?: NonNullable<Json>
          id?: string
          section_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      admin_audit_log: {
        Row: {
          action: string
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          label: string | null
          performed_by: string | null
          performed_by_email: string | null
          related_counts: NonNullable<Json>
          related_snapshot: NonNullable<Json>
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          label?: string | null
          performed_by?: string | null
          performed_by_email?: string | null
          related_counts?: NonNullable<Json>
          related_snapshot?: NonNullable<Json>
          snapshot?: NonNullable<Json>
        }
        Update: {
          action?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          label?: string | null
          performed_by?: string | null
          performed_by_email?: string | null
          related_counts?: NonNullable<Json>
          related_snapshot?: NonNullable<Json>
          snapshot?: NonNullable<Json>
        }
        Relationships: []
      }
      blocked_ips: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          ip: string
          reason: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          ip: string
          reason?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          ip?: string
          reason?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      blog_comments: {
        Row: {
          content: string
          created_at: string
          email: string
          id: string
          is_approved: boolean
          is_spam: boolean
          name: string
          post_id: string
          reply: string | null
          reply_date: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          email: string
          id?: string
          is_approved?: boolean
          is_spam?: boolean
          name: string
          post_id: string
          reply?: string | null
          reply_date?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          email?: string
          id?: string
          is_approved?: boolean
          is_spam?: boolean
          name?: string
          post_id?: string
          reply?: string | null
          reply_date?: string | null
        }
        Relationships: []
      }
      blog_likes: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          post_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          post_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          post_id?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          category: string
          content: string
          cover_image: string | null
          created_at: string
          created_by: string | null
          excerpt: string
          id: string
          is_published: boolean
          published_at: string | null
          read_time: string | null
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          content: string
          cover_image?: string | null
          created_at?: string
          created_by?: string | null
          excerpt: string
          id?: string
          is_published?: boolean
          published_at?: string | null
          read_time?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          content?: string
          cover_image?: string | null
          created_at?: string
          created_by?: string | null
          excerpt?: string
          id?: string
          is_published?: boolean
          published_at?: string | null
          read_time?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      blog_views: {
        Row: {
          created_at: string
          id: string
          ip_hash: string | null
          post_id: string
          viewer_email: string | null
          viewer_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip_hash?: string | null
          post_id: string
          viewer_email?: string | null
          viewer_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ip_hash?: string | null
          post_id?: string
          viewer_email?: string | null
          viewer_name?: string | null
        }
        Relationships: []
      }
      certificates: {
        Row: {
          category: string
          created_at: string
          date: string | null
          id: string
          image_url: string | null
          issuer: string
          sort_order: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          date?: string | null
          id?: string
          image_url?: string | null
          issuer?: string
          sort_order?: number | null
          title: string
        }
        Update: {
          category?: string
          created_at?: string
          date?: string | null
          id?: string
          image_url?: string | null
          issuer?: string
          sort_order?: number | null
          title?: string
        }
        Relationships: []
      }
      connector_file_downloads: {
        Row: {
          created_at: string
          file_id: string | null
          file_name: string
          group_name: string
          id: string
          user_email: string | null
          user_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_id?: string | null
          file_name: string
          group_name: string
          id?: string
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          created_at?: string
          file_id?: string | null
          file_name?: string
          group_name?: string
          id?: string
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "connector_file_downloads_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "connector_files"
            referencedColumns: ["id"]
          },
        ]
      }
      connector_files: {
        Row: {
          blocked_until: string | null
          created_at: string
          created_by: string | null
          description: string | null
          downloadable: boolean
          enabled: boolean
          extension: string
          file_name: string
          group_description: string | null
          group_link: string | null
          group_name: string
          id: string
          kind: string
          size_bytes: number
          sort_order: number
          storage_path: string
          tags: string[]
        }
        ComputedFields: never
        Insert: {
          blocked_until?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          downloadable?: boolean
          enabled?: boolean
          extension: string
          file_name: string
          group_description?: string | null
          group_link?: string | null
          group_name: string
          id?: string
          kind?: string
          size_bytes?: number
          sort_order?: number
          storage_path: string
          tags?: string[]
        }
        Update: {
          blocked_until?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          downloadable?: boolean
          enabled?: boolean
          extension?: string
          file_name?: string
          group_description?: string | null
          group_link?: string | null
          group_name?: string
          id?: string
          kind?: string
          size_bytes?: number
          sort_order?: number
          storage_path?: string
          tags?: string[]
        }
        Relationships: []
      }
      content_overrides: {
        Row: {
          data: NonNullable<Json>
          item_id: string
          kind: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          data?: NonNullable<Json>
          item_id: string
          kind: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          data?: NonNullable<Json>
          item_id?: string
          kind?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      download_tracking: {
        Row: {
          content_id: string
          content_type: string
          created_at: string | null
          downloader_email: string | null
          downloader_name: string | null
          file_type: string
          id: string
        }
        ComputedFields: never
        Insert: {
          content_id: string
          content_type: string
          created_at?: string | null
          downloader_email?: string | null
          downloader_name?: string | null
          file_type: string
          id?: string
        }
        Update: {
          content_id?: string
          content_type?: string
          created_at?: string | null
          downloader_email?: string | null
          downloader_name?: string | null
          file_type?: string
          id?: string
        }
        Relationships: []
      }
      exploration_inquiries: {
        Row: {
          created_at: string
          email: string
          exploration_id: string | null
          exploration_title: string | null
          id: string
          message: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          exploration_id?: string | null
          exploration_title?: string | null
          id?: string
          message: string
          name: string
        }
        Update: {
          created_at?: string
          email?: string
          exploration_id?: string | null
          exploration_title?: string | null
          id?: string
          message?: string
          name?: string
        }
        Relationships: []
      }
      exploration_likes: {
        Row: {
          created_at: string
          exploration_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exploration_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          exploration_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exploration_likes_exploration_id_fkey"
            columns: ["exploration_id"]
            isOneToOne: false
            referencedRelation: "explorations"
            referencedColumns: ["id"]
          },
        ]
      }
      exploration_offers: {
        Row: {
          created_at: string
          description: string
          enabled: boolean
          exploration_id: string
          id: string
          kind: string
          price_inr: number
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          enabled?: boolean
          exploration_id: string
          id?: string
          kind: string
          price_inr: number
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          enabled?: boolean
          exploration_id?: string
          id?: string
          kind?: string
          price_inr?: number
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "exploration_offers_exploration_id_fkey"
            columns: ["exploration_id"]
            isOneToOne: false
            referencedRelation: "explorations"
            referencedColumns: ["id"]
          },
        ]
      }
      exploration_parts: {
        Row: {
          created_at: string
          description: string
          enabled: boolean
          exploration_id: string
          file_name: string
          id: string
          offer_id: string | null
          size_bytes: number
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          enabled?: boolean
          exploration_id: string
          file_name: string
          id?: string
          offer_id?: string | null
          size_bytes?: number
          storage_path: string
        }
        Update: {
          created_at?: string
          description?: string
          enabled?: boolean
          exploration_id?: string
          file_name?: string
          id?: string
          offer_id?: string | null
          size_bytes?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "exploration_parts_exploration_id_fkey"
            columns: ["exploration_id"]
            isOneToOne: false
            referencedRelation: "explorations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exploration_parts_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "exploration_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      exploration_purchases: {
        Row: {
          amount_paise: number
          created_at: string
          currency: string
          exploration_id: string
          id: string
          offer_id: string
          offer_title: string
          order_id: string
          paid_at: string | null
          payment_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paise: number
          created_at?: string
          currency?: string
          exploration_id: string
          id?: string
          offer_id: string
          offer_title: string
          order_id: string
          paid_at?: string | null
          payment_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          amount_paise?: number
          created_at?: string
          currency?: string
          exploration_id?: string
          id?: string
          offer_id?: string
          offer_title?: string
          order_id?: string
          paid_at?: string | null
          payment_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exploration_purchases_exploration_id_fkey"
            columns: ["exploration_id"]
            isOneToOne: false
            referencedRelation: "explorations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exploration_purchases_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "exploration_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      exploration_views: {
        Row: {
          created_at: string
          exploration_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exploration_id: string
          id?: string
        }
        Update: {
          created_at?: string
          exploration_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exploration_views_exploration_id_fkey"
            columns: ["exploration_id"]
            isOneToOne: false
            referencedRelation: "explorations"
            referencedColumns: ["id"]
          },
        ]
      }
      explorations: {
        Row: {
          contact_note: string | null
          created_at: string
          created_by: string | null
          description: string
          drive_videos: NonNullable<Json>
          id: string
          images: string[]
          is_visible: boolean
          paid_parts: boolean
          product_price_inr: number | null
          sort_order: number
          status: string
          tags: string[]
          technical_content: string
          technical_document_name: string | null
          technical_document_url: string | null
          technical_documents: NonNullable<Json>
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_note?: string | null
          created_at?: string
          created_by?: string | null
          description: string
          drive_videos?: NonNullable<Json>
          id?: string
          images?: string[]
          is_visible?: boolean
          paid_parts?: boolean
          product_price_inr?: number | null
          sort_order?: number
          status?: string
          tags?: string[]
          technical_content?: string
          technical_document_name?: string | null
          technical_document_url?: string | null
          technical_documents?: NonNullable<Json>
          title: string
          updated_at?: string
        }
        Update: {
          contact_note?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          drive_videos?: NonNullable<Json>
          id?: string
          images?: string[]
          is_visible?: boolean
          paid_parts?: boolean
          product_price_inr?: number | null
          sort_order?: number
          status?: string
          tags?: string[]
          technical_content?: string
          technical_document_name?: string | null
          technical_document_url?: string | null
          technical_documents?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      gallery_drive_videos: {
        Row: {
          created_at: string
          description: string | null
          drive_url: string
          hidden: boolean
          id: string
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          drive_url: string
          hidden?: boolean
          id?: string
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          drive_url?: string
          hidden?: boolean
          id?: string
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      gallery_overrides: {
        Row: {
          base: string
          deleted: boolean
          description: string | null
          hidden: boolean
          sort_order: number | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base: string
          deleted?: boolean
          description?: string | null
          hidden?: boolean
          sort_order?: number | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          base?: string
          deleted?: boolean
          description?: string | null
          hidden?: boolean
          sort_order?: number | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      guest_visitors: {
        Row: {
          email: string
          id: string
          ip_address: string | null
          name: string
          user_agent: string | null
          visited_at: string
        }
        ComputedFields: never
        Insert: {
          email: string
          id?: string
          ip_address?: string | null
          name: string
          user_agent?: string | null
          visited_at?: string
        }
        Update: {
          email?: string
          id?: string
          ip_address?: string | null
          name?: string
          user_agent?: string | null
          visited_at?: string
        }
        Relationships: []
      }
      hidden_static_blog_posts: {
        Row: {
          created_at: string
          hidden_by: string | null
          hidden_by_email: string | null
          post_id: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hidden_by?: string | null
          hidden_by_email?: string | null
          post_id: string
          title?: string | null
        }
        Update: {
          created_at?: string
          hidden_by?: string | null
          hidden_by_email?: string | null
          post_id?: string
          title?: string | null
        }
        Relationships: []
      }
      industrial_projects: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          description: string
          id: string
          is_published: boolean
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          is_published?: boolean
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          is_published?: boolean
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      mind_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          user_id?: string | null
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          email: string
          id: string
          is_active: boolean
          name: string | null
          source: string | null
          subscribed_at: string
          unsubscribe_token: string | null
        }
        ComputedFields: never
        Insert: {
          email: string
          id?: string
          is_active?: boolean
          name?: string | null
          source?: string | null
          subscribed_at?: string
          unsubscribe_token?: string | null
        }
        Update: {
          email?: string
          id?: string
          is_active?: boolean
          name?: string | null
          source?: string | null
          subscribed_at?: string
          unsubscribe_token?: string | null
        }
        Relationships: []
      }
      otp_codes: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          id: string
          otp: string
          used: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at: string
          id?: string
          otp: string
          used?: boolean
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          otp?: string
          used?: boolean
        }
        Relationships: []
      }
      profiles: {
        Row: {
          access_expires_at: string | null
          can_download: boolean
          created_at: string
          daily_download_limit: number | null
          display_name: string | null
          email: string | null
          id: string
          industrial_access: boolean
          last_ip: string | null
          locked_at: string | null
          purchase_access: boolean
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_expires_at?: string | null
          can_download?: boolean
          created_at?: string
          daily_download_limit?: number | null
          display_name?: string | null
          email?: string | null
          id?: string
          industrial_access?: boolean
          last_ip?: string | null
          locked_at?: string | null
          purchase_access?: boolean
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_expires_at?: string | null
          can_download?: boolean
          created_at?: string
          daily_download_limit?: number | null
          display_name?: string | null
          email?: string | null
          id?: string
          industrial_access?: boolean
          last_ip?: string | null
          locked_at?: string | null
          purchase_access?: boolean
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_comments: {
        Row: {
          content: string
          created_at: string
          email: string
          id: string
          is_approved: boolean
          is_spam: boolean
          name: string
          project_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          email: string
          id?: string
          is_approved?: boolean
          is_spam?: boolean
          name: string
          project_id: string
        }
        Update: {
          content?: string
          created_at?: string
          email?: string
          id?: string
          is_approved?: boolean
          is_spam?: boolean
          name?: string
          project_id?: string
        }
        Relationships: []
      }
      project_likes: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          project_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          project_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          project_id?: string
        }
        Relationships: []
      }
      project_reads: {
        Row: {
          created_at: string
          id: string
          project_id: string
          reader_email: string | null
          reader_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          project_id: string
          reader_email?: string | null
          reader_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          project_id?: string
          reader_email?: string | null
          reader_name?: string | null
        }
        Relationships: []
      }
      project_views: {
        Row: {
          created_at: string
          id: string
          ip_hash: string | null
          project_id: string
          viewer_email: string | null
          viewer_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip_hash?: string | null
          project_id: string
          viewer_email?: string | null
          viewer_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ip_hash?: string | null
          project_id?: string
          viewer_email?: string | null
          viewer_name?: string | null
        }
        Relationships: []
      }
      projects: {
        Row: {
          article_slug: string | null
          category: string
          created_at: string
          created_by: string | null
          description: string
          featured: boolean | null
          github_url: string | null
          id: string
          images: string[] | null
          is_published: boolean
          live_url: string | null
          tech_stack: string[] | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          article_slug?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          description: string
          featured?: boolean | null
          github_url?: string | null
          id?: string
          images?: string[] | null
          is_published?: boolean
          live_url?: string | null
          tech_stack?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          article_slug?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string
          featured?: boolean | null
          github_url?: string | null
          id?: string
          images?: string[] | null
          is_published?: boolean
          live_url?: string | null
          tech_stack?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      publish_notifications: {
        Row: {
          content_id: string | null
          created_at: string
          error_message: string | null
          failed_count: number
          id: string
          kind: string
          note: string | null
          sent_count: number
          slug: string | null
          status: string
          title: string
          total_subscribers: number
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          content_id?: string | null
          created_at?: string
          error_message?: string | null
          failed_count?: number
          id?: string
          kind: string
          note?: string | null
          sent_count?: number
          slug?: string | null
          status?: string
          title: string
          total_subscribers?: number
          triggered_by?: string | null
        }
        Update: {
          content_id?: string | null
          created_at?: string
          error_message?: string | null
          failed_count?: number
          id?: string
          kind?: string
          note?: string | null
          sent_count?: number
          slug?: string | null
          status?: string
          title?: string
          total_subscribers?: number
          triggered_by?: string | null
        }
        Relationships: []
      }
      razorpay_payment_tests: {
        Row: {
          amount_paise: number
          created_at: string
          currency: string
          exploration_id: string
          id: string
          order_id: string
          paid_at: string | null
          payment_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paise?: number
          created_at?: string
          currency?: string
          exploration_id: string
          id?: string
          order_id: string
          paid_at?: string | null
          payment_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          amount_paise?: number
          created_at?: string
          currency?: string
          exploration_id?: string
          id?: string
          order_id?: string
          paid_at?: string | null
          payment_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "razorpay_payment_tests_exploration_id_fkey"
            columns: ["exploration_id"]
            isOneToOne: false
            referencedRelation: "explorations"
            referencedColumns: ["id"]
          },
        ]
      }
      site_visits: {
        Row: {
          created_at: string
          id: string
          ip: string | null
          path: string
          referrer: string | null
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip?: string | null
          path: string
          referrer?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ip?: string | null
          path?: string
          referrer?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      skills: {
        Row: {
          category: string
          color_token: string | null
          created_at: string
          id: string
          level: number
          name: string
          skill_type: string
          sort_order: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          color_token?: string | null
          created_at?: string
          id?: string
          level?: number
          name: string
          skill_type?: string
          sort_order?: number | null
          updated_at?: string
        }
        Update: {
          category?: string
          color_token?: string | null
          created_at?: string
          id?: string
          level?: number
          name?: string
          skill_type?: string
          sort_order?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      toolchain_overrides: {
        Row: {
          custom: boolean
          deleted: boolean
          description: string | null
          hidden: boolean
          logo_url: string | null
          name: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          custom?: boolean
          deleted?: boolean
          description?: string | null
          hidden?: boolean
          logo_url?: string | null
          name: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          custom?: boolean
          deleted?: boolean
          description?: string | null
          hidden?: boolean
          logo_url?: string | null
          name?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      user_activity: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: string | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      work_experiences: {
        Row: {
          category: string
          company: string
          created_at: string
          description: string
          duration: string
          id: string
          location: string
          skills: string[] | null
          sort_order: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          company: string
          created_at?: string
          description?: string
          duration?: string
          id?: string
          location?: string
          skills?: string[] | null
          sort_order?: number | null
          title: string
        }
        Update: {
          category?: string
          company?: string
          created_at?: string
          description?: string
          duration?: string
          id?: string
          location?: string
          skills?: string[] | null
          sort_order?: number | null
          title?: string
        }
        Relationships: []
      }
    }
    Views: {
      blog_comments_public: {
        Row: {
          content: string | null
          created_at: string | null
          id: string | null
          is_approved: boolean | null
          name: string | null
          post_id: string | null
          reply: string | null
          reply_date: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string | null
          id?: string | null
          is_approved?: boolean | null
          name?: string | null
          post_id?: string | null
          reply?: string | null
          reply_date?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string | null
          id?: string | null
          is_approved?: boolean | null
          name?: string | null
          post_id?: string | null
          reply?: string | null
          reply_date?: string | null
        }
        Relationships: []
      }
      blog_likes_public: {
        Row: {
          created_at: string | null
          id: string | null
          name: string | null
          post_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string | null
          name?: string | null
          post_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string | null
          name?: string | null
          post_id?: string | null
        }
        Relationships: []
      }
      blog_view_counts: {
        Row: {
          post_id: string | null
          unique_viewers: number | null
          view_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      project_comments_public: {
        Row: {
          content: string | null
          created_at: string | null
          id: string | null
          is_approved: boolean | null
          name: string | null
          project_id: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string | null
          id?: string | null
          is_approved?: boolean | null
          name?: string | null
          project_id?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string | null
          id?: string | null
          is_approved?: boolean | null
          name?: string | null
          project_id?: string | null
        }
        Relationships: []
      }
      project_likes_public: {
        Row: {
          created_at: string | null
          id: string | null
          name: string | null
          project_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string | null
          name?: string | null
          project_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string | null
          name?: string | null
          project_id?: string | null
        }
        Relationships: []
      }
      project_read_counts: {
        Row: {
          project_id: string | null
          read_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      project_view_counts: {
        Row: {
          project_id: string | null
          unique_viewers: number | null
          view_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      exploration_like_count: { Args: { p_id: string }; Returns: number }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      record_exploration_view: { Args: { p_id: string }; Returns: undefined }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
