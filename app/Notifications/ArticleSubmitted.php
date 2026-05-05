<?php

namespace App\Notifications;

use Illuminate\Notifications\Notification;
use App\Models\Article;

class ArticleSubmitted extends Notification
{
    protected $article;

    public function __construct(Article $article)
    {
        $this->article = $article;
    }

    public function via($notifiable)
    {
        return ['database'];
    }

    public function toDatabase($notifiable)
    {
        return [
            'article_id' => $this->article->id,
            'titre' => $this->article->titre,
            'message' => 'Nouvel article soumis : ' . $this->article->titre,
        ];
    }
}
